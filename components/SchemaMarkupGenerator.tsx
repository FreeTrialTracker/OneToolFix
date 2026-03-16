'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Copy, Check } from 'lucide-react';

export default function SchemaMarkupGenerator() {
  const [schemaType, setSchemaType] = useState('Article');
  const [copied, setCopied] = useState(false);

  const [articleData, setArticleData] = useState({
    headline: '',
    description: '',
    author: '',
    datePublished: '',
    image: ''
  });

  const [productData, setProductData] = useState({
    name: '',
    description: '',
    image: '',
    brand: '',
    price: '',
    currency: 'USD'
  });

  const [organizationData, setOrganizationData] = useState({
    name: '',
    url: '',
    logo: '',
    description: ''
  });

  const generateSchema = () => {
    let schema: any = {
      '@context': 'https://schema.org'
    };

    if (schemaType === 'Article') {
      schema = {
        ...schema,
        '@type': 'Article',
        headline: articleData.headline,
        description: articleData.description,
        author: {
          '@type': 'Person',
          name: articleData.author
        },
        datePublished: articleData.datePublished,
        image: articleData.image
      };
    } else if (schemaType === 'Product') {
      schema = {
        ...schema,
        '@type': 'Product',
        name: productData.name,
        description: productData.description,
        image: productData.image,
        brand: {
          '@type': 'Brand',
          name: productData.brand
        },
        offers: {
          '@type': 'Offer',
          price: productData.price,
          priceCurrency: productData.currency
        }
      };
    } else if (schemaType === 'Organization') {
      schema = {
        ...schema,
        '@type': 'Organization',
        name: organizationData.name,
        url: organizationData.url,
        logo: organizationData.logo,
        description: organizationData.description
      };
    }

    return JSON.stringify(schema, null, 2);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(generateSchema());
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Schema Type</CardTitle>
          <CardDescription>Select the type of structured data to generate</CardDescription>
        </CardHeader>
        <CardContent>
          <Select value={schemaType} onValueChange={setSchemaType}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Article">Article</SelectItem>
              <SelectItem value="Product">Product</SelectItem>
              <SelectItem value="Organization">Organization</SelectItem>
            </SelectContent>
          </Select>
        </CardContent>
      </Card>

      {schemaType === 'Article' && (
        <Card>
          <CardHeader>
            <CardTitle>Article Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="headline">Headline</Label>
              <Input
                id="headline"
                value={articleData.headline}
                onChange={(e) => setArticleData({ ...articleData, headline: e.target.value })}
                placeholder="Your article title"
              />
            </div>
            <div>
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                value={articleData.description}
                onChange={(e) => setArticleData({ ...articleData, description: e.target.value })}
                placeholder="Brief description of the article"
              />
            </div>
            <div>
              <Label htmlFor="author">Author Name</Label>
              <Input
                id="author"
                value={articleData.author}
                onChange={(e) => setArticleData({ ...articleData, author: e.target.value })}
                placeholder="John Doe"
              />
            </div>
            <div>
              <Label htmlFor="datePublished">Date Published</Label>
              <Input
                id="datePublished"
                type="date"
                value={articleData.datePublished}
                onChange={(e) => setArticleData({ ...articleData, datePublished: e.target.value })}
              />
            </div>
            <div>
              <Label htmlFor="image">Image URL</Label>
              <Input
                id="image"
                value={articleData.image}
                onChange={(e) => setArticleData({ ...articleData, image: e.target.value })}
                placeholder="https://example.com/image.jpg"
              />
            </div>
          </CardContent>
        </Card>
      )}

      {schemaType === 'Product' && (
        <Card>
          <CardHeader>
            <CardTitle>Product Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="productName">Product Name</Label>
              <Input
                id="productName"
                value={productData.name}
                onChange={(e) => setProductData({ ...productData, name: e.target.value })}
                placeholder="Product name"
              />
            </div>
            <div>
              <Label htmlFor="productDesc">Description</Label>
              <Textarea
                id="productDesc"
                value={productData.description}
                onChange={(e) => setProductData({ ...productData, description: e.target.value })}
                placeholder="Product description"
              />
            </div>
            <div>
              <Label htmlFor="productImage">Image URL</Label>
              <Input
                id="productImage"
                value={productData.image}
                onChange={(e) => setProductData({ ...productData, image: e.target.value })}
                placeholder="https://example.com/product.jpg"
              />
            </div>
            <div>
              <Label htmlFor="brand">Brand</Label>
              <Input
                id="brand"
                value={productData.brand}
                onChange={(e) => setProductData({ ...productData, brand: e.target.value })}
                placeholder="Brand name"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="price">Price</Label>
                <Input
                  id="price"
                  value={productData.price}
                  onChange={(e) => setProductData({ ...productData, price: e.target.value })}
                  placeholder="29.99"
                />
              </div>
              <div>
                <Label htmlFor="currency">Currency</Label>
                <Input
                  id="currency"
                  value={productData.currency}
                  onChange={(e) => setProductData({ ...productData, currency: e.target.value })}
                  placeholder="USD"
                />
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {schemaType === 'Organization' && (
        <Card>
          <CardHeader>
            <CardTitle>Organization Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="orgName">Organization Name</Label>
              <Input
                id="orgName"
                value={organizationData.name}
                onChange={(e) => setOrganizationData({ ...organizationData, name: e.target.value })}
                placeholder="Company name"
              />
            </div>
            <div>
              <Label htmlFor="orgUrl">Website URL</Label>
              <Input
                id="orgUrl"
                value={organizationData.url}
                onChange={(e) => setOrganizationData({ ...organizationData, url: e.target.value })}
                placeholder="https://example.com"
              />
            </div>
            <div>
              <Label htmlFor="orgLogo">Logo URL</Label>
              <Input
                id="orgLogo"
                value={organizationData.logo}
                onChange={(e) => setOrganizationData({ ...organizationData, logo: e.target.value })}
                placeholder="https://example.com/logo.png"
              />
            </div>
            <div>
              <Label htmlFor="orgDesc">Description</Label>
              <Textarea
                id="orgDesc"
                value={organizationData.description}
                onChange={(e) => setOrganizationData({ ...organizationData, description: e.target.value })}
                placeholder="Brief description of the organization"
              />
            </div>
          </CardContent>
        </Card>
      )}

      <Card>
        <CardHeader>
          <CardTitle>Generated JSON-LD Schema</CardTitle>
          <CardDescription>Copy this code and paste it in the &lt;head&gt; section of your HTML</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="relative">
            <pre className="bg-slate-950 text-slate-50 p-4 rounded-lg overflow-x-auto text-sm">
              <code>{`<script type="application/ld+json">\n${generateSchema()}\n</script>`}</code>
            </pre>
            <Button
              onClick={handleCopy}
              size="sm"
              className="absolute top-2 right-2"
              variant="secondary"
            >
              {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
