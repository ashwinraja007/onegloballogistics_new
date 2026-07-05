import React from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent } from '@/components/ui/card';
import { Trash2, Plus, GripVertical } from 'lucide-react';
import ImagePickerField from './ImagePickerField';

interface Slide {
  src: string;
  text: string;
}

interface HeroSliderEditorProps {
  slides: Slide[];
  intervalMs: number;
  onChange: (slides: Slide[], intervalMs: number) => void;
}

const HeroSliderEditor: React.FC<HeroSliderEditorProps> = ({ slides, intervalMs, onChange }) => {
  const updateSlide = (index: number, field: keyof Slide, value: string) => {
    const updated = slides.map((s, i) => (i === index ? { ...s, [field]: value } : s));
    onChange(updated, intervalMs);
  };

  const addSlide = () => {
    onChange([...slides, { src: '', text: '' }], intervalMs);
  };

  const removeSlide = (index: number) => {
    onChange(slides.filter((_, i) => i !== index), intervalMs);
  };

  return (
    <div className="space-y-4">
      {/* Interval control */}
      <div className="flex items-center gap-4 p-4 bg-blue-50 rounded-lg">
        <Label className="text-sm font-medium whitespace-nowrap">Slide Interval (ms)</Label>
        <Input
          type="number"
          value={intervalMs}
          min={1000}
          step={500}
          onChange={(e) => onChange(slides, parseInt(e.target.value) || 5000)}
          className="w-32"
        />
        <span className="text-xs text-gray-500">e.g. 5000 = 5 seconds</span>
      </div>

      {/* Slides */}
      <div className="space-y-3">
        {slides.map((slide, index) => (
          <Card key={index} className="border border-gray-200">
            <CardContent className="p-4">
              <div className="flex items-start gap-3">
                <div className="text-gray-400 pt-2">
                  <GripVertical className="h-4 w-4" />
                </div>
                <div className="flex-1 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-gray-400 bg-gray-100 px-2 py-0.5 rounded">Slide {index + 1}</span>
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      className="text-red-400 hover:text-red-600 hover:bg-red-50 h-7 w-7 p-0"
                      onClick={() => removeSlide(index)}
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </Button>
                  </div>

                  {/* Image picker */}
                  <ImagePickerField
                    label="Slide Image"
                    value={slide.src}
                    onChange={(v) => updateSlide(index, 'src', v)}
                  />

                  <div>
                    <Label className="text-xs text-gray-500 mb-1 block">Slide Text / Headline</Label>
                    <Input
                      value={slide.text}
                      onChange={(e) => updateSlide(index, 'text', e.target.value)}
                      placeholder="Slide headline text..."
                    />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Button type="button" variant="outline" onClick={addSlide} className="w-full border-dashed">
        <Plus className="h-4 w-4 mr-2" />
        Add Slide
      </Button>
    </div>
  );
};

export default HeroSliderEditor;
