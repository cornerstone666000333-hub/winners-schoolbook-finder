import importlib.util,json,pathlib,tempfile,unittest
spec=importlib.util.spec_from_file_location('builder',pathlib.Path(__file__).with_name('build-catalogue-shards.py'));builder=importlib.util.module_from_spec(spec);spec.loader.exec_module(builder)
class CatalogRules(unittest.TestCase):
 def test_department_mapping_preserves_sixth_secondary_year(self):
  self.assertEqual(builder.departments('textbooks',['s6']),['alevel'])
 def test_general_items_have_a_safe_existing_department(self):
  self.assertEqual(builder.departments('general',[]),['more'])
 def test_editions_and_authors_are_not_merged_by_title_alone(self):
  self.assertNotEqual(builder.identity({'title':'Mathematics','author':'A'}),builder.identity({'title':'Mathematics','author':'B'}))
  self.assertNotEqual(builder.identity({'title':'Mathematics 2nd edition'}),builder.identity({'title':'Mathematics 3rd edition'}))
 def test_shelf_counts_and_all_pages_cover_the_full_catalog(self):
  root=pathlib.Path('public/catalogue-data')
  manifest=json.loads((root/'manifest.json').read_text())
  books={k:v for f in (root/'books').glob('*.json') for k,v in json.loads(f.read_text()).items()}
  self.assertEqual(len(books),manifest['total'])
  self.assertEqual(sum(b['legacy'] for b in books.values()),manifest['existingPreserved'])
  self.assertEqual(sum(not b['legacy'] for b in books.values()),manifest['added'])
  self.assertTrue(any(any(s['seller']!='winners' for s in b['sources']) for b in books.values()))
  for collection,total in manifest['collections'].items():
   if collection!='all' and not collection.startswith('department/'):continue
   expected={id for id,b in books.items() if collection=='all' or collection.split('/')[1] in b['departments']}
   self.assertEqual(len(expected),total)
   seen=[]
   first=json.loads((root/'browse'/collection/'1.json').read_text())
   for number in range(1,first['totalPages']+1):
    page=json.loads((root/'browse'/collection/f'{number}.json').read_text())
    self.assertEqual(page['total'],total)
    self.assertEqual(page['page'],number)
    seen.extend(b['id'] for b in page['items'])
   self.assertEqual(len(seen),total)
   self.assertEqual(set(seen),expected)
   if collection.startswith('department/'):
    search=json.loads((root/'search'/f'{collection.split("/")[1]}.json').read_text())
    self.assertEqual({b['id'] for b in search},expected)
 def test_snapshot_preserves_existing_prices_and_missing_prices(self):
  root=pathlib.Path('public/catalogue-data');books={k:v for f in (root/'books').glob('*.json') for k,v in json.loads(f.read_text()).items()}
  old=list(pathlib.Path('legacy-catalog/site-data/products').glob('*.json'))
  for f in old:
   p=json.loads(f.read_text());b=books['winners-'+p['slug']]
   self.assertEqual((b['title'],b['price'],b['images'],b['options']),(p['name'],p['price'],p['images'],p['options']))
  ask=[b for b in books.values() if b['price'] is None];self.assertTrue(ask)
  self.assertTrue(all(b['priceStatus']=='ask' for b in ask))
  for f in (root/'browse').rglob('*.json'):
   page=json.loads(f.read_text());self.assertLessEqual(len(page['items']),24)
   for item in page['items']:self.assertIn(item['id'],books)
  for f in (root/'lookup').glob('*.json'):
   for key,(prefix,id) in json.loads(f.read_text()).items():
    self.assertIn(id,json.loads((root/'books'/f'{prefix}.json').read_text()))
if __name__=='__main__':unittest.main()
