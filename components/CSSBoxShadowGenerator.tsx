'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Copy, Check } from 'lucide-react';
import { Textarea } from '@/components/ui/textarea';

export default function CSSBoxShadowGenerator() {
  const [horizontalOffset, setHorizontalOffset] = useState(0);
  const [verticalOffset, setVerticalOffset] = useState(4);
  const [blurRadius, setBlurRadius] = useState(6);
  const [spreadRadius, setSpreadRadius] = useState(0);
  const [shadowColor, setShadowColor] = useState('#000000');
  const [opacity, setOpacity] = useState(0.1);
  const [inset, setInset] = useState(false);
  const [copied, setCopied] = useState(false);

  const generateCSS = () => {
    const rgba = hexToRgba(shadowColor, opacity);
    const insetStr = inset ? 'inset ' : '';
    return `box-shadow: ${insetStr}${horizontalOffset}px ${verticalOffset}px ${blurRadius}px ${spreadRadius}px ${rgba};`;
  };

  const hexToRgba = (hex: string, alpha: number): string => {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    if (result) {
      const r = parseInt(result[1], 16);
      const g = parseInt(result[2], 16);
      const b = parseInt(result[3], 16);
      return `rgba(${r}, ${g}, ${b}, ${alpha})`;
    }
    return `rgba(0, 0, 0, ${alpha})`;
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(generateCSS());
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const cssCode = generateCSS();

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>CSS Box Shadow Generator</CardTitle>
          <CardDescription>
            Create CSS box shadows with visual controls and live preview
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Preview */}
          <div>
            <Label className="mb-2 block">Shadow Preview</Label>
            <div className="w-full h-64 bg-gray-100 rounded-lg flex items-center justify-center p-8">
              <div
                className="w-48 h-48 bg-white rounded-lg"
                style={{ boxShadow: cssCode.replace('box-shadow: ', '').replace(';', '') }}
              />
            </div>
          </div>

          {/* Controls */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="h-offset">Horizontal Offset (px)</Label>
              <Input
                id="h-offset"
                type="number"
                value={horizontalOffset}
                onChange={(e) => setHorizontalOffset(parseInt(e.target.value) || 0)}
              />
            </div>

            <div>
              <Label htmlFor="v-offset">Vertical Offset (px)</Label>
              <Input
                id="v-offset"
                type="number"
                value={verticalOffset}
                onChange={(e) => setVerticalOffset(parseInt(e.target.value) || 0)}
              />
            </div>

            <div>
              <Label htmlFor="blur">Blur Radius (px)</Label>
              <Input
                id="blur"
                type="number"
                min="0"
                value={blurRadius}
                onChange={(e) => setBlurRadius(Math.max(0, parseInt(e.target.value) || 0))}
              />
            </div>

            <div>
              <Label htmlFor="spread">Spread Radius (px)</Label>
              <Input
                id="spread"
                type="number"
                value={spreadRadius}
                onChange={(e) => setSpreadRadius(parseInt(e.target.value) || 0)}
              />
            </div>

            <div>
              <Label htmlFor="color">Shadow Color</Label>
              <div className="flex gap-2">
                <Input
                  id="color"
                  type="color"
                  value={shadowColor}
                  onChange={(e) => setShadowColor(e.target.value)}
                  className="w-20"
                />
                <Input
                  type="text"
                  value={shadowColor}
                  onChange={(e) => setShadowColor(e.target.value)}
                  className="flex-1 font-mono"
                />
              </div>
            </div>

            <div>
              <Label htmlFor="opacity">Opacity</Label>
              <Input
                id="opacity"
                type="number"
                min="0"
                max="1"
                step="0.1"
                value={opacity}
                onChange={(e) => setOpacity(parseFloat(e.target.value) || 0)}
              />
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <Checkbox
              id="inset"
              checked={inset}
              onCheckedChange={(checked) => setInset(checked as boolean)}
            />
            <Label htmlFor="inset" className="cursor-pointer">
              Inset shadow (inner shadow)
            </Label>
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
              rows={2}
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
                  setHorizontalOffset(0);
                  setVerticalOffset(1);
                  setBlurRadius(3);
                  setSpreadRadius(0);
                  setOpacity(0.12);
                  setInset(false);
                }}
              >
                Subtle
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  setHorizontalOffset(0);
                  setVerticalOffset(4);
                  setBlurRadius(6);
                  setSpreadRadius(0);
                  setOpacity(0.1);
                  setInset(false);
                }}
              >
                Small
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  setHorizontalOffset(0);
                  setVerticalOffset(10);
                  setBlurRadius(15);
                  setSpreadRadius(0);
                  setOpacity(0.1);
                  setInset(false);
                }}
              >
                Medium
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  setHorizontalOffset(0);
                  setVerticalOffset(20);
                  setBlurRadius(25);
                  setSpreadRadius(0);
                  setOpacity(0.15);
                  setInset(false);
                }}
              >
                Large
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
