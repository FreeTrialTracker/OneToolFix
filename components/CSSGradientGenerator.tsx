'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Copy, Check, Plus, X } from 'lucide-react';
import { Textarea } from '@/components/ui/textarea';

interface ColorStop {
  color: string;
  position: number;
}

export default function CSSGradientGenerator() {
  const [gradientType, setGradientType] = useState<'linear' | 'radial'>('linear');
  const [angle, setAngle] = useState(90);
  const [colorStops, setColorStops] = useState<ColorStop[]>([
    { color: '#3B82F6', position: 0 },
    { color: '#8B5CF6', position: 100 }
  ]);
  const [copied, setCopied] = useState(false);

  const addColorStop = () => {
    const newPosition = colorStops.length > 0
      ? Math.min(100, Math.max(...colorStops.map(s => s.position)) + 25)
      : 50;
    setColorStops([...colorStops, { color: '#10B981', position: newPosition }]);
  };

  const removeColorStop = (index: number) => {
    if (colorStops.length > 2) {
      setColorStops(colorStops.filter((_, i) => i !== index));
    }
  };

  const updateColorStop = (index: number, field: 'color' | 'position', value: string | number) => {
    const newStops = [...colorStops];
    if (field === 'color') {
      newStops[index].color = value as string;
    } else {
      newStops[index].position = Math.max(0, Math.min(100, value as number));
    }
    setColorStops(newStops);
  };

  const generateCSS = () => {
    const sortedStops = [...colorStops].sort((a, b) => a.position - b.position);
    const stopsString = sortedStops
      .map(stop => `${stop.color} ${stop.position}%`)
      .join(', ');

    if (gradientType === 'linear') {
      return `background: linear-gradient(${angle}deg, ${stopsString});`;
    } else {
      return `background: radial-gradient(circle, ${stopsString});`;
    }
  };

  const generateGradientStyle = () => {
    const sortedStops = [...colorStops].sort((a, b) => a.position - b.position);
    const stopsString = sortedStops
      .map(stop => `${stop.color} ${stop.position}%`)
      .join(', ');

    if (gradientType === 'linear') {
      return `linear-gradient(${angle}deg, ${stopsString})`;
    } else {
      return `radial-gradient(circle, ${stopsString})`;
    }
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
          <CardTitle>CSS Gradient Generator</CardTitle>
          <CardDescription>
            Create beautiful CSS gradients with live preview and multiple color stops
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Preview */}
          <div>
            <Label className="mb-2 block">Gradient Preview</Label>
            <div
              className="w-full h-48 rounded-lg border-2 border-gray-300 shadow-inner"
              style={{ background: generateGradientStyle() }}
            />
          </div>

          {/* Gradient Type */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="gradient-type">Gradient Type</Label>
              <Select
                value={gradientType}
                onValueChange={(value) => setGradientType(value as 'linear' | 'radial')}
              >
                <SelectTrigger id="gradient-type">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="linear">Linear</SelectItem>
                  <SelectItem value="radial">Radial</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {gradientType === 'linear' && (
              <div>
                <Label htmlFor="angle">Angle (degrees)</Label>
                <Input
                  id="angle"
                  type="number"
                  min="0"
                  max="360"
                  value={angle}
                  onChange={(e) => setAngle(parseInt(e.target.value) || 0)}
                />
              </div>
            )}
          </div>

          {/* Color Stops */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <Label>Color Stops</Label>
              <Button onClick={addColorStop} size="sm" variant="outline">
                <Plus className="w-4 h-4 mr-1" />
                Add Stop
              </Button>
            </div>

            <div className="space-y-3">
              {colorStops.map((stop, index) => (
                <div key={index} className="flex gap-2 items-end">
                  <div className="flex-1">
                    <Label htmlFor={`color-${index}`} className="text-xs">Color</Label>
                    <Input
                      id={`color-${index}`}
                      type="color"
                      value={stop.color}
                      onChange={(e) => updateColorStop(index, 'color', e.target.value)}
                      className="h-10"
                    />
                  </div>
                  <div className="flex-1">
                    <Label htmlFor={`position-${index}`} className="text-xs">Position (%)</Label>
                    <Input
                      id={`position-${index}`}
                      type="number"
                      min="0"
                      max="100"
                      value={stop.position}
                      onChange={(e) => updateColorStop(index, 'position', parseInt(e.target.value) || 0)}
                    />
                  </div>
                  {colorStops.length > 2 && (
                    <Button
                      onClick={() => removeColorStop(index)}
                      variant="outline"
                      size="icon"
                      className="flex-shrink-0"
                    >
                      <X className="w-4 h-4" />
                    </Button>
                  )}
                </div>
              ))}
            </div>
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
        </CardContent>
      </Card>
    </div>
  );
}
