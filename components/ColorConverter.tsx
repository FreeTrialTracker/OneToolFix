'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Copy, Check } from 'lucide-react';

interface ColorFormats {
  hex: string;
  rgb: string;
  hsl: string;
}

export default function ColorConverter() {
  const [hexInput, setHexInput] = useState('#3B82F6');
  const [rgbR, setRgbR] = useState(59);
  const [rgbG, setRgbG] = useState(130);
  const [rgbB, setRgbB] = useState(246);
  const [hslH, setHslH] = useState(217);
  const [hslS, setHslS] = useState(91);
  const [hslL, setHslL] = useState(60);
  const [copied, setCopied] = useState<string | null>(null);

  const hexToRgb = (hex: string): { r: number; g: number; b: number } | null => {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result ? {
      r: parseInt(result[1], 16),
      g: parseInt(result[2], 16),
      b: parseInt(result[3], 16)
    } : null;
  };

  const rgbToHex = (r: number, g: number, b: number): string => {
    return '#' + [r, g, b].map(x => {
      const hex = Math.max(0, Math.min(255, x)).toString(16);
      return hex.length === 1 ? '0' + hex : hex;
    }).join('').toUpperCase();
  };

  const rgbToHsl = (r: number, g: number, b: number): { h: number; s: number; l: number } => {
    r /= 255;
    g /= 255;
    b /= 255;
    const max = Math.max(r, g, b);
    const min = Math.min(r, g, b);
    let h = 0, s = 0;
    const l = (max + min) / 2;

    if (max !== min) {
      const d = max - min;
      s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
      switch (max) {
        case r: h = ((g - b) / d + (g < b ? 6 : 0)) / 6; break;
        case g: h = ((b - r) / d + 2) / 6; break;
        case b: h = ((r - g) / d + 4) / 6; break;
      }
    }

    return {
      h: Math.round(h * 360),
      s: Math.round(s * 100),
      l: Math.round(l * 100)
    };
  };

  const hslToRgb = (h: number, s: number, l: number): { r: number; g: number; b: number } => {
    h /= 360;
    s /= 100;
    l /= 100;
    let r, g, b;

    if (s === 0) {
      r = g = b = l;
    } else {
      const hue2rgb = (p: number, q: number, t: number) => {
        if (t < 0) t += 1;
        if (t > 1) t -= 1;
        if (t < 1/6) return p + (q - p) * 6 * t;
        if (t < 1/2) return q;
        if (t < 2/3) return p + (q - p) * (2/3 - t) * 6;
        return p;
      };

      const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
      const p = 2 * l - q;
      r = hue2rgb(p, q, h + 1/3);
      g = hue2rgb(p, q, h);
      b = hue2rgb(p, q, h - 1/3);
    }

    return {
      r: Math.round(r * 255),
      g: Math.round(g * 255),
      b: Math.round(b * 255)
    };
  };

  const updateFromHex = (hex: string) => {
    const rgb = hexToRgb(hex);
    if (rgb) {
      setRgbR(rgb.r);
      setRgbG(rgb.g);
      setRgbB(rgb.b);
      const hsl = rgbToHsl(rgb.r, rgb.g, rgb.b);
      setHslH(hsl.h);
      setHslS(hsl.s);
      setHslL(hsl.l);
    }
  };

  const updateFromRgb = (r: number, g: number, b: number) => {
    const hex = rgbToHex(r, g, b);
    setHexInput(hex);
    const hsl = rgbToHsl(r, g, b);
    setHslH(hsl.h);
    setHslS(hsl.s);
    setHslL(hsl.l);
  };

  const updateFromHsl = (h: number, s: number, l: number) => {
    const rgb = hslToRgb(h, s, l);
    setRgbR(rgb.r);
    setRgbG(rgb.g);
    setRgbB(rgb.b);
    const hex = rgbToHex(rgb.r, rgb.g, rgb.b);
    setHexInput(hex);
  };

  const handleHexChange = (value: string) => {
    setHexInput(value);
    if (/^#[0-9A-Fa-f]{6}$/.test(value)) {
      updateFromHex(value);
    }
  };

  const handleCopy = (format: string, value: string) => {
    navigator.clipboard.writeText(value);
    setCopied(format);
    setTimeout(() => setCopied(null), 2000);
  };

  const currentColor = rgbToHex(rgbR, rgbG, rgbB);

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Color Code Converter</CardTitle>
          <CardDescription>
            Convert between HEX, RGB, and HSL color formats with live preview
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Color Preview */}
          <div className="flex flex-col items-center">
            <Label className="mb-2">Color Preview</Label>
            <div
              className="w-full h-32 rounded-lg border-2 border-gray-300 shadow-inner"
              style={{ backgroundColor: currentColor }}
            />
          </div>

          {/* HEX Input */}
          <div>
            <Label htmlFor="hex">HEX Color Code</Label>
            <div className="flex gap-2 mt-2">
              <Input
                id="hex"
                value={hexInput}
                onChange={(e) => handleHexChange(e.target.value)}
                placeholder="#3B82F6"
                className="font-mono"
              />
              <Button
                onClick={() => handleCopy('hex', hexInput)}
                variant="outline"
                size="icon"
              >
                {copied === 'hex' ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              </Button>
            </div>
          </div>

          {/* RGB Input */}
          <div>
            <Label>RGB Color Values</Label>
            <div className="grid grid-cols-3 gap-3 mt-2">
              <div>
                <Label htmlFor="rgb-r" className="text-xs text-gray-600">Red</Label>
                <Input
                  id="rgb-r"
                  type="number"
                  min="0"
                  max="255"
                  value={rgbR}
                  onChange={(e) => {
                    const val = parseInt(e.target.value) || 0;
                    setRgbR(val);
                    updateFromRgb(val, rgbG, rgbB);
                  }}
                />
              </div>
              <div>
                <Label htmlFor="rgb-g" className="text-xs text-gray-600">Green</Label>
                <Input
                  id="rgb-g"
                  type="number"
                  min="0"
                  max="255"
                  value={rgbG}
                  onChange={(e) => {
                    const val = parseInt(e.target.value) || 0;
                    setRgbG(val);
                    updateFromRgb(rgbR, val, rgbB);
                  }}
                />
              </div>
              <div>
                <Label htmlFor="rgb-b" className="text-xs text-gray-600">Blue</Label>
                <Input
                  id="rgb-b"
                  type="number"
                  min="0"
                  max="255"
                  value={rgbB}
                  onChange={(e) => {
                    const val = parseInt(e.target.value) || 0;
                    setRgbB(val);
                    updateFromRgb(rgbR, rgbG, val);
                  }}
                />
              </div>
            </div>
            <div className="flex gap-2 mt-2">
              <Input
                value={`rgb(${rgbR}, ${rgbG}, ${rgbB})`}
                readOnly
                className="font-mono bg-slate-50"
              />
              <Button
                onClick={() => handleCopy('rgb', `rgb(${rgbR}, ${rgbG}, ${rgbB})`)}
                variant="outline"
                size="icon"
              >
                {copied === 'rgb' ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              </Button>
            </div>
          </div>

          {/* HSL Input */}
          <div>
            <Label>HSL Color Values</Label>
            <div className="grid grid-cols-3 gap-3 mt-2">
              <div>
                <Label htmlFor="hsl-h" className="text-xs text-gray-600">Hue (0-360)</Label>
                <Input
                  id="hsl-h"
                  type="number"
                  min="0"
                  max="360"
                  value={hslH}
                  onChange={(e) => {
                    const val = parseInt(e.target.value) || 0;
                    setHslH(val);
                    updateFromHsl(val, hslS, hslL);
                  }}
                />
              </div>
              <div>
                <Label htmlFor="hsl-s" className="text-xs text-gray-600">Saturation (%)</Label>
                <Input
                  id="hsl-s"
                  type="number"
                  min="0"
                  max="100"
                  value={hslS}
                  onChange={(e) => {
                    const val = parseInt(e.target.value) || 0;
                    setHslS(val);
                    updateFromHsl(hslH, val, hslL);
                  }}
                />
              </div>
              <div>
                <Label htmlFor="hsl-l" className="text-xs text-gray-600">Lightness (%)</Label>
                <Input
                  id="hsl-l"
                  type="number"
                  min="0"
                  max="100"
                  value={hslL}
                  onChange={(e) => {
                    const val = parseInt(e.target.value) || 0;
                    setHslL(val);
                    updateFromHsl(hslH, hslS, val);
                  }}
                />
              </div>
            </div>
            <div className="flex gap-2 mt-2">
              <Input
                value={`hsl(${hslH}, ${hslS}%, ${hslL}%)`}
                readOnly
                className="font-mono bg-slate-50"
              />
              <Button
                onClick={() => handleCopy('hsl', `hsl(${hslH}, ${hslS}%, ${hslL}%)`)}
                variant="outline"
                size="icon"
              >
                {copied === 'hsl' ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
