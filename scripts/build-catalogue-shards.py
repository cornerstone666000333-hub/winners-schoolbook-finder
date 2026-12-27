"""Build a finite public JSON snapshot. Run after /tmp source extraction completes.
Usage: python3 scripts/build-catalogue-shards.py SOURCE_DIRECTORY OUTPUT_DIRECTORY
Never mutates the legacy imported catalog. No remote image downloads.
"""
import collections, hashlib, json, math, pathlib, re, sys, unicodedata

def norm(value):
    return re.sub(r'\s+', ' ', unicodedata.normalize('NFKC', value or '').casefold()).strip()

def identity(p):
    # Preserve punctuation, editions, authors and variant choices. A title alone is not proof of duplication.
    return (norm(p['title']), norm(p.get('author', '')), json.dumps(p.get('options', []), sort_keys=True, ensure_ascii=False))

def departments(category, classes):
    fixed={'storybooks':'stories','stationery':'stationery','reference':'reference','dictionaries':'reference','atlases':'reference','faith':'faith','bibles':'faith'}
    if category in fixed:return [fixed[category]]
    if category!='textbooks':return ['more']
    groups={'nursery':{'baby','middle','top'},'primary':{f'p{i}' for i in range(1,8)},'secondary':{f's{i}' for i in range(1,5)},'alevel':{'s5','s6'},'university':{'tertiary'}}
    return [k for k,v in groups.items() if v.intersection(classes)] or ['more']

def write(root, path, data):
    target=root/path;target.parent.mkdir(parents=True,exist_ok=True)
    target.write_text(json.dumps(data, ensure_ascii=False, separators=(',',':')),encoding='utf-8')

def main(source, output):
    source=pathlib.Path(source);output=pathlib.Path(output)
    report=json.loads((source/'fetch-report.json').read_text())
    if report['failures']:raise ValueError('Incomplete source extraction')
    external={}
    for file in sorted((source/'books').glob('*.json')):external.update(json.loads(file.read_text()))
    indexes=[(f.stem,row) for f in sorted((source/'search').glob('*.json')) for row in json.loads(f.read_text())]
    if any(row[0] not in external for _,row in indexes):raise ValueError('Missing detail records')
    oldroot=pathlib.Path('legacy-catalog/site-data/products')
    products=[];existing={};by_identity={};aliases={};merges=0
    for file in sorted(oldroot.glob('*.json')):
        p=json.loads(file.read_text());id='winners-'+p['slug']
        price=p.get('price');price=price if isinstance(price,(int,float)) and price>0 else None
        item={'id':id,'slug':p['slug'],'title':p['name'],'author':p.get('brand',''),'price':price,'currency':'UGX','priceStatus':'priced' if price else 'ask','classIds':[norm(p['class']).replace('.', '').replace(' ', '')] if p.get('class') else [],'departments':[p['department']],'subject':p.get('subject',''),'description':p.get('description',''),'images':p.get('images',[]),'thumbnail':next((i['url'] for i in p.get('images',[]) if i.get('url')),''),'options':p.get('options',[]),'stockStatus':'IN_STOCK' if p.get('inStock') else 'OUT_OF_STOCK','sources':[{'seller':'winners','sourceUrl':'https://www.winnersbookshop.com/product-page/'+p['slug']}],'legacy':True}
        products.append(item);existing[p['slug']]=item;by_identity.setdefault(identity(item),item)
    for seller,row in indexes:
        p=external[row[0]];title=p.get('title','').strip()
        if not title:raise ValueError('Missing title '+row[0])
        classes=sorted(set(p.get('classIds') or []));price=p.get('price');price=price if isinstance(price,(int,float)) and price>0 else None
        source_url=p.get('sourceUrl','');category=p.get('categoryId') or 'general'
        item={'id':p['id'],'slug':p.get('slug') or p['id'],'title':title,'author':p.get('author') or '', 'price':price,'currency':p.get('currency') or 'UGX','priceStatus':'priced' if price else 'ask','classIds':classes,'departments':departments(category,classes),'categoryId':category,'subject':'','description':p.get('description') or '', 'thumbnail':p.get('thumbnail') or '', 'images':[], 'options':p.get('options') or [],'stockStatus':p.get('stockStatus') or 'NOT_CONFIRMED','sources':[{'seller':seller,'sourceUrl':source_url}],'legacy':False}
        # Exact Winners slug is authoritative; otherwise require title+author+variants identity.
        slug=source_url.rstrip('/').split('/')[-1]
        match=existing.get(slug) if seller=='winners' else None
        match=match or by_identity.get(identity(item))
        if match:
            aliases[item['id']]=match['id'];merges+=1
            if item['sources'][0] not in match['sources']:match['sources'].extend(item['sources'])
            # Do not overwrite existing Winners records or their availability/price.
            if not match['legacy']:
                if match['price'] is None and price is not None:match['price']=price;match['currency']=item['currency'];match['priceStatus']='priced'
                for key in ['thumbnail','description']:
                    if not match[key]:match[key]=item[key]
                match['classIds']=sorted(set(match['classIds']+classes))
                match['departments']=departments(match['categoryId'],match['classIds'])
        else:
            products.append(item);by_identity[identity(item)]=item
    products.sort(key=lambda p:(norm(p['title']),p['id']))
    groups=collections.defaultdict(list);details=collections.defaultdict(dict);lookup={};search=collections.defaultdict(list)
    for p in products:
        prefix=hashlib.sha256(p['id'].encode()).hexdigest()[:3];details[prefix][p['id']]=p;lookup[p['id']]=prefix
        summary={k:p[k] for k in ['id','slug','title','thumbnail','price','priceStatus','currency','stockStatus','classIds','departments','subject','legacy']}
        # Only the all/department collections are read by the shop routes.
        # Class and category filters use the compact search shards instead.
        keys=['all']+['department/'+d for d in p['departments']]
        for key in keys:groups[key].append(summary)
        row={**summary,'author':p['author']}
        # One compact row per canonical item, split by department; fetched only for search.
        for d in p['departments']:search[d].append(row)
    for key,items in groups.items():
        pages=math.ceil(len(items)/24)
        for i in range(pages):write(output,'browse/'+key+'/'+str(i+1)+'.json',{'items':items[i*24:(i+1)*24],'total':len(items),'page':i+1,'totalPages':pages})
    for prefix,items in details.items():write(output,'books/'+prefix+'.json',items)
    for dept,rows in search.items():write(output,'search/'+dept+'.json',rows)
    # Two-level locator avoids downloading a huge global id/slug map on phones.
    locators=collections.defaultdict(dict)
    for id,prefix in lookup.items():locators[prefix][id]=[prefix,id]
    for p in products:
        if p['legacy']:locators[hashlib.sha256(p['slug'].encode()).hexdigest()[:3]][p['slug']]=[lookup[p['id']],p['id']]
    for alias,id in aliases.items():locators[hashlib.sha256(alias.encode()).hexdigest()[:3]][alias]=[lookup[id],id]
    for prefix,mapping in locators.items():write(output,'lookup/'+prefix+'.json',mapping)
    stats={'sourceRows':len(indexes),'sourceDetailRecords':len(external),'existingPreserved':len(existing),'mergedSourceRows':merges,'total':len(products),'added':len(products)-len(existing),'askForPrice':sum(p['price'] is None for p in products),'missingClass':sum(not p['classIds'] for p in products),'missingThumbnail':sum(not p['thumbnail'] for p in products),'pageSize':24,'collections':{k:len(v) for k,v in sorted(groups.items())},'detailShards':len(details),'deduplication':'Exact Winners source slug, or title + author + variant options. Title-only matches are not merged.','remoteImages':'URLs retained; no images fetched during catalog generation.','priceNote':'Third-party prices and stock are source observations, not verified Winners offers.'}
    write(output,'manifest.json',stats);write(output,'import-report.json',stats)
    print(json.dumps(stats,indent=2))

if __name__=='__main__':main(*sys.argv[1:])
