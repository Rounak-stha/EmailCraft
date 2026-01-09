'use client';

import { useState } from 'react';
import { useEditor } from '@/lib/email-editor/editor-context';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Settings2, Plus } from 'lucide-react';
import type { EmailTheme } from '@/lib/email-editor/types';
import { generateId } from '@/lib/email-editor/utils';

export function ThemeEditor() {
  const { state, dispatch, themes } = useEditor();
  const [editingTheme, setEditingTheme] = useState<EmailTheme | null>(null);
  const [isOpen, setIsOpen] = useState(false);

  const handleEditTheme = () => {
    setEditingTheme({ ...state.activeTheme });
    setIsOpen(true);
  };

  const handleCreateTheme = () => {
    const newTheme: EmailTheme = {
      ...state.activeTheme,
      id: generateId(),
      name: 'New Theme',
    };
    setEditingTheme(newTheme);
    setIsOpen(true);
  };

  const handleSaveTheme = () => {
    if (editingTheme) {
      dispatch({ type: 'SET_THEME', payload: editingTheme });
      setIsOpen(false);
      setEditingTheme(null);
    }
  };

  const updateThemeField = (path: string[], value: string) => {
    if (!editingTheme) return;

    const newTheme = { ...editingTheme };
    let current: any = newTheme;

    for (let i = 0; i < path.length - 1; i++) {
      current[path[i]] = { ...current[path[i]] };
      current = current[path[i]];
    }

    current[path[path.length - 1]] = value;
    setEditingTheme(newTheme);
  };

  return (
    <Sheet open={isOpen} onOpenChange={setIsOpen}>
      <SheetTrigger asChild>
        <Button
          variant="outline"
          size="sm"
          className="gap-2 bg-transparent"
          onClick={handleEditTheme}
        >
          <Settings2 className="h-4 w-4" />
          Edit Theme
        </Button>
      </SheetTrigger>
      <SheetContent className="w- sm:w-135 overflow-y-auto p-2">
        <SheetHeader>
          <SheetTitle>Theme Editor</SheetTitle>
          <SheetDescription>
            Customize the visual appearance of your email. Changes apply to all blocks instantly.
          </SheetDescription>
        </SheetHeader>

        {editingTheme && (
          <div className="mt-2 space-y-6 px-2">
            {/* Theme Name */}
            <div className="space-y-2">
              <Label htmlFor="theme-name">Theme Name</Label>
              <Input
                id="theme-name"
                value={editingTheme.name}
                onChange={(e) => setEditingTheme({ ...editingTheme, name: e.target.value })}
              />
            </div>

            <Tabs defaultValue="colors" className="w-full">
              <TabsList className="grid w-full grid-cols-4">
                <TabsTrigger value="colors">Colors</TabsTrigger>
                <TabsTrigger value="typography">Typography</TabsTrigger>
                <TabsTrigger value="spacing">Spacing</TabsTrigger>
                <TabsTrigger value="button">Button</TabsTrigger>
              </TabsList>

              {/* Colors Tab */}
              <TabsContent value="colors" className="space-y-4 mt-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="color-primary">Primary</Label>
                    <div className="flex gap-2">
                      <Input
                        id="color-primary"
                        type="color"
                        value={editingTheme.colors.primary}
                        onChange={(e) => updateThemeField(['colors', 'primary'], e.target.value)}
                        className="w-12 h-10 p-1 cursor-pointer"
                      />
                      <Input
                        value={editingTheme.colors.primary}
                        onChange={(e) => updateThemeField(['colors', 'primary'], e.target.value)}
                        className="flex-1"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="color-secondary">Secondary</Label>
                    <div className="flex gap-2">
                      <Input
                        id="color-secondary"
                        type="color"
                        value={editingTheme.colors.secondary}
                        onChange={(e) => updateThemeField(['colors', 'secondary'], e.target.value)}
                        className="w-12 h-10 p-1 cursor-pointer"
                      />
                      <Input
                        value={editingTheme.colors.secondary}
                        onChange={(e) => updateThemeField(['colors', 'secondary'], e.target.value)}
                        className="flex-1"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="color-background">Background</Label>
                    <div className="flex gap-2">
                      <Input
                        id="color-background"
                        type="color"
                        value={editingTheme.colors.background}
                        onChange={(e) => updateThemeField(['colors', 'background'], e.target.value)}
                        className="w-12 h-10 p-1 cursor-pointer"
                      />
                      <Input
                        value={editingTheme.colors.background}
                        onChange={(e) => updateThemeField(['colors', 'background'], e.target.value)}
                        className="flex-1"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="color-text">Text</Label>
                    <div className="flex gap-2">
                      <Input
                        id="color-text"
                        type="color"
                        value={editingTheme.colors.text}
                        onChange={(e) => updateThemeField(['colors', 'text'], e.target.value)}
                        className="w-12 h-10 p-1 cursor-pointer"
                      />
                      <Input
                        value={editingTheme.colors.text}
                        onChange={(e) => updateThemeField(['colors', 'text'], e.target.value)}
                        className="flex-1"
                      />
                    </div>
                  </div>
                </div>
              </TabsContent>

              {/* Typography Tab */}
              <TabsContent value="typography" className="space-y-4 mt-4">
                <div className="space-y-2">
                  <Label htmlFor="font-family">Font Family</Label>
                  <select
                    id="font-family"
                    value={editingTheme.typography.fontFamily}
                    onChange={(e) => updateThemeField(['typography', 'fontFamily'], e.target.value)}
                    className="w-full h-10 px-3 rounded-md border border-input bg-background"
                  >
                    <option value="Arial, Helvetica, sans-serif">Arial</option>
                    <option value="Georgia, Times, serif">Georgia</option>
                    <option value="Verdana, Geneva, sans-serif">Verdana</option>
                    <option value="Tahoma, Geneva, sans-serif">Tahoma</option>
                    <option value="Trebuchet MS, sans-serif">Trebuchet MS</option>
                  </select>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="base-font-size">Base Font Size</Label>
                    <Input
                      id="base-font-size"
                      value={editingTheme.typography.baseFontSize}
                      onChange={(e) =>
                        updateThemeField(['typography', 'baseFontSize'], e.target.value)
                      }
                      placeholder="16px"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="line-height">Line Height</Label>
                    <Input
                      id="line-height"
                      value={editingTheme.typography.lineHeight}
                      onChange={(e) =>
                        updateThemeField(['typography', 'lineHeight'], e.target.value)
                      }
                      placeholder="1.5"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="h1-size">H1 Size</Label>
                    <Input
                      id="h1-size"
                      value={editingTheme.typography.h1FontSize}
                      onChange={(e) =>
                        updateThemeField(['typography', 'h1FontSize'], e.target.value)
                      }
                      placeholder="32px"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="h2-size">H2 Size</Label>
                    <Input
                      id="h2-size"
                      value={editingTheme.typography.h2FontSize}
                      onChange={(e) =>
                        updateThemeField(['typography', 'h2FontSize'], e.target.value)
                      }
                      placeholder="24px"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="h3-size">H3 Size</Label>
                    <Input
                      id="h3-size"
                      value={editingTheme.typography.h3FontSize}
                      onChange={(e) =>
                        updateThemeField(['typography', 'h3FontSize'], e.target.value)
                      }
                      placeholder="20px"
                    />
                  </div>
                </div>
              </TabsContent>

              {/* Spacing Tab */}
              <TabsContent value="spacing" className="space-y-4 mt-4">
                <div className="grid grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="spacing-small">Small</Label>
                    <Input
                      id="spacing-small"
                      value={editingTheme.spacing.small}
                      onChange={(e) => updateThemeField(['spacing', 'small'], e.target.value)}
                      placeholder="8px"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="spacing-medium">Medium</Label>
                    <Input
                      id="spacing-medium"
                      value={editingTheme.spacing.medium}
                      onChange={(e) => updateThemeField(['spacing', 'medium'], e.target.value)}
                      placeholder="16px"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="spacing-large">Large</Label>
                    <Input
                      id="spacing-large"
                      value={editingTheme.spacing.large}
                      onChange={(e) => updateThemeField(['spacing', 'large'], e.target.value)}
                      placeholder="32px"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label>Divider</Label>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="flex gap-2">
                      <Input
                        type="color"
                        value={editingTheme.divider.color}
                        onChange={(e) => updateThemeField(['divider', 'color'], e.target.value)}
                        className="w-12 h-10 p-1 cursor-pointer"
                      />
                      <Input
                        value={editingTheme.divider.color}
                        onChange={(e) => updateThemeField(['divider', 'color'], e.target.value)}
                        className="flex-1"
                        placeholder="Color"
                      />
                    </div>
                    <Input
                      value={editingTheme.divider.thickness}
                      onChange={(e) => updateThemeField(['divider', 'thickness'], e.target.value)}
                      placeholder="Thickness (1px)"
                    />
                  </div>
                </div>
              </TabsContent>

              {/* Button Tab */}
              <TabsContent value="button" className="space-y-4 mt-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="btn-bg">Background</Label>
                    <div className="flex gap-2">
                      <Input
                        id="btn-bg"
                        type="color"
                        value={editingTheme.button.backgroundColor}
                        onChange={(e) =>
                          updateThemeField(['button', 'backgroundColor'], e.target.value)
                        }
                        className="w-12 h-10 p-1 cursor-pointer"
                      />
                      <Input
                        value={editingTheme.button.backgroundColor}
                        onChange={(e) =>
                          updateThemeField(['button', 'backgroundColor'], e.target.value)
                        }
                        className="flex-1"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="btn-text">Text Color</Label>
                    <div className="flex gap-2">
                      <Input
                        id="btn-text"
                        type="color"
                        value={editingTheme.button.textColor}
                        onChange={(e) => updateThemeField(['button', 'textColor'], e.target.value)}
                        className="w-12 h-10 p-1 cursor-pointer"
                      />
                      <Input
                        value={editingTheme.button.textColor}
                        onChange={(e) => updateThemeField(['button', 'textColor'], e.target.value)}
                        className="flex-1"
                      />
                    </div>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="btn-radius">Border Radius</Label>
                    <Input
                      id="btn-radius"
                      value={editingTheme.button.borderRadius}
                      onChange={(e) => updateThemeField(['button', 'borderRadius'], e.target.value)}
                      placeholder="6px"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="btn-padding">Padding</Label>
                    <Input
                      id="btn-padding"
                      value={editingTheme.button.padding}
                      onChange={(e) => updateThemeField(['button', 'padding'], e.target.value)}
                      placeholder="12px 24px"
                    />
                  </div>
                </div>

                {/* Button Preview */}
                <div className="mt-4 p-4 border border-border rounded-md">
                  <Label className="text-xs text-muted-foreground mb-2 block">Preview</Label>
                  <div className="text-center">
                    <span
                      style={{
                        display: 'inline-block',
                        backgroundColor: editingTheme.button.backgroundColor,
                        color: editingTheme.button.textColor,
                        borderRadius: editingTheme.button.borderRadius,
                        padding: editingTheme.button.padding,
                        fontFamily: editingTheme.typography.fontFamily,
                        fontSize: editingTheme.typography.baseFontSize,
                        fontWeight: 600,
                      }}
                    >
                      Button Preview
                    </span>
                  </div>
                </div>
              </TabsContent>
            </Tabs>

            <div className="flex justify-between pt-4 border-t border-border">
              <Button variant="outline" onClick={() => setIsOpen(false)}>
                Cancel
              </Button>
              <div className="flex gap-2">
                <Button variant="outline" onClick={handleCreateTheme}>
                  <Plus className="h-4 w-4 mr-1" />
                  Save as New
                </Button>
                <Button onClick={handleSaveTheme}>Apply Theme</Button>
              </div>
            </div>
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
}
