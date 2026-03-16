'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Copy, Check } from 'lucide-react';
import { Textarea } from '@/components/ui/textarea';

export default function CSSBorderRadiusGenerator() {
  const [allCorners, setAllCorners] = useState(8);
  const [useIndividual, setUseIndividual] = useState(false);
  const [topLeft, setTopLeft] = useState(8);
  const [topRight, setTopRight] = useState(8);
  const [bottomRight, setBottomRight] = useState(8);
  const [bottomLeft, setBottomLeft] = useState(8);
  const [unit, setUnit] = useState<'px' | 'rem' | '%'>('px');
  const [copied, setCopied] = useState(false);

  const generateCSS = () => {
    if (!useIndividual) {
      return `border-radius: ${allCorners}${unit};`;
    }

    if (topLeft === topRight && topRight === bottomRight && bottomRight === bottomLeft) {
      return `border-radius: ${topLeft}${unit};`;
    }

    if (topLeft === bottomRight && topRight === bottomLeft) {
      return `border-radius: ${topLeft}${unit} ${topRight}${unit};`;
    }

    return `border-radius: ${topLeft}${unit} ${topRight}${unit} ${bottomRight}${unit} ${bottomLeft}${unit};`;
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(generateCSS());
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleAllCornersChange = (value: number) => {
    setAllCorners(value);
    if (!useIndividual) {
      setTopLeft(value);
      setTopRight(value);
      setBottomRight(value);
      setBottomLeft(value);
    }
  };

  const cssCode = generateCSS();

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>CSS Border Radius Generator</CardTitle>
          <CardDescription>
            Create border-radius values for all corners with live preview
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Preview */}
          <div>
            <Label className="mb-2 block">Border Radius Preview</Label>
            <div className="w-full h-64 bg-gray-100 rounded-lg flex items-center justify-center p-8">
              <div
                className="w-48 h-48 bg-blue-500"
                style={{
                  borderTopLeftRadius: useIndividual ? `${topLeft}${unit}` : `${allCorners}${unit}`,
                  borderTopRightRadius: useIndividual ? `${topRight}${unit}` : `${allCorners}${unit}`,
                  borderBottomRightRadius: useIndividual ? `${bottomRight}${unit}` : `${allCorners}${unit}`,
                  borderBottomLeftRadius: useIndividual ? `${bottomLeft}${unit}` : `${allCorners}${unit}`
                }}
              />
            </div>
          </div>

          {/* Controls */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <Checkbox
                id="individual"
                checked={useIndividual}
                onCheckedChange={(checked) => setUseIndividual(checked as boolean)}
              />
              <Label htmlFor="individual" className="cursor-pointer">
                Use individual corner values
              </Label>
            </div>

            <div>
              <Label htmlFor="unit">Unit</Label>
              <div className="flex gap-2 mt-2">
                <Button
                  variant={unit === 'px' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setUnit('px')}
                >
                  px
                </Button>
                <Button
                  variant={unit === 'rem' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setUnit('rem')}
                >
                  rem
                </Button>
                <Button
                  variant={unit === '%' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setUnit('%')}
                >
                  %
                </Button>
              </div>
            </div>

            {!useIndividual ? (
              <div>
                <Label htmlFor="all-corners">All Corners</Label>
                <Input
                  id="all-corners"
                  type="number"
                  min="0"
                  value={allCorners}
                  onChange={(e) => handleAllCornersChange(parseInt(e.target.value) || 0)}
                />
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="top-left">Top Left</Label>
                  <Input
                    id="top-left"
                    type="number"
                    min="0"
                    value={topLeft}
                    onChange={(e) => setTopLeft(parseInt(e.target.value) || 0)}
                  />
                </div>

                <div>
                  <Label htmlFor="top-right">Top Right</Label>
                  <Input
                    id="top-right"
                    type="number"
                    min="0"
                    value={topRight}
                    onChange={(e) => setTopRight(parseInt(e.target.value) || 0)}
                  />
                </div>

                <div>
                  <Label htmlFor="bottom-right">Bottom Right</Label>
                  <Input
                    id="bottom-right"
                    type="number"
                    min="0"
                    value={bottomRight}
                    onChange={(e) => setBottomRight(parseInt(e.target.value) || 0)}
                  />
                </div>

                <div>
                  <Label htmlFor="bottom-left">Bottom Left</Label>
                  <Input
                    id="bottom-left"
                    type="number"
                    min="0"
                    value={bottomLeft}
                    onChange={(e) => setBottomLeft(parseInt(e.target.value) || 0)}
                  />
                </div>
              </div>
            )}
          </div>

          {/* CSS Output */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <Label>CSS Code</Label>
              <Button onClick={handleCopy} size="sm" variant="outline">
                {copied ? <Check className="w-4 h-4 mr-1" /> : <Copy className="w-4 h-4 mr-1" />}
                {copied ? 'Copied!' : 'Copy'}
              </Button>
            </div>
            <Textarea
              value={cssCode}
              readOnly
              className="font-mono text-sm bg-slate-50"
              rows={1}
            />
          </div>

          {/* Quick Presets */}
          <div>
            <Label className="mb-2 block">Quick Presets</Label>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  setUseIndividual(false);
                  setAllCorners(0);
                  handleAllCornersChange(0);
                }}
              >
                None
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  setUseIndividual(false);
                  setAllCorners(4);
                  handleAllCornersChange(4);
                }}
              >
                Small
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  setUseIndividual(false);
                  setAllCorners(8);
                  handleAllCornersChange(8);
                }}
              >
                Medium
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  setUseIndividual(false);
                  setAllCorners(16);
                  handleAllCornersChange(16);
                }}
              >
                Large
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  setUnit('%');
                  setUseIndividual(false);
                  setAllCorners(50);
                  handleAllCornersChange(50);
                }}
              >
                Circle
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  setUseIndividual(true);
                  setTopLeft(50);
                  setTopRight(0);
                  setBottomRight(50);
                  setBottomLeft(0);
                }}
              >
                Organic
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
