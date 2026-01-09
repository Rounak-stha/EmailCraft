'use client';

import { useState } from 'react';
import { useEditor } from '@/lib/email-editor/editor-context';
import { Button } from '@/components/ui/button';
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { LayoutTemplate, Save, Trash2 } from 'lucide-react';
import type { Block } from '@/lib/email-editor/types';
import { generateId } from '@/lib/email-editor/utils';
import { cn } from '@/lib/utils';

interface Template {
  id: string;
  name: string;
  description: string;
  category: 'starter' | 'marketing' | 'transactional' | 'promotional';
  blocks: Block[];
  createdAt: Date;
}

const defaultTemplates: Template[] = [
  {
    id: 'welcome',
    name: 'Welcome Email',
    description: 'Warm welcome with onboarding steps',
    category: 'starter',
    blocks: [
      {
        id: generateId(),
        type: 'heading1',
        content: 'Welcome to the team!',
        styles: { paddingTop: 24, paddingBottom: 8 },
      },
      {
        id: generateId(),
        type: 'paragraph',
        content:
          "We're thrilled to have you join us. This is the beginning of something great, and we can't wait to see what you'll accomplish.",
        styles: { paddingTop: 8, paddingBottom: 16 },
      },
      {
        id: generateId(),
        type: 'divider',
        style: 'solid',
        styles: { paddingTop: 8, paddingBottom: 8 },
      },
      {
        id: generateId(),
        type: 'heading2',
        content: 'Get started in 3 steps',
        styles: { paddingTop: 16, paddingBottom: 8 },
      },
      {
        id: generateId(),
        type: 'paragraph',
        content:
          "1. Complete your profile — personalize your experience\n2. Explore the dashboard — discover what's possible\n3. Connect with the community — you're not alone",
        styles: { paddingTop: 4, paddingBottom: 20 },
      },
      {
        id: generateId(),
        type: 'button',
        text: 'Get Started',
        url: '#',
        variant: 'primary',
        styles: { paddingTop: 8, paddingBottom: 24, textAlign: 'left' },
        borderRadius: 8,
      },
      {
        id: generateId(),
        type: 'divider',
        style: 'solid',
        styles: { paddingTop: 8, paddingBottom: 8 },
      },
      {
        id: generateId(),
        type: 'paragraph',
        content: "Questions? Just reply to this email — we're always here to help.",
        styles: { paddingTop: 12, paddingBottom: 16 },
      },
    ],
    createdAt: new Date(),
  },
  {
    id: 'newsletter',
    name: 'Weekly Newsletter',
    description: 'Clean newsletter with sections',
    category: 'marketing',
    blocks: [
      {
        id: generateId(),
        type: 'heading1',
        content: "This Week's Highlights",
        styles: { paddingTop: 24, paddingBottom: 8 },
      },
      {
        id: generateId(),
        type: 'paragraph',
        content: 'The latest updates, insights, and stories — curated just for you.',
        styles: { paddingTop: 4, paddingBottom: 16 },
      },
      {
        id: generateId(),
        type: 'divider',
        style: 'solid',
        styles: { paddingTop: 8, paddingBottom: 8 },
      },
      {
        id: generateId(),
        type: 'heading2',
        content: 'Featured Story',
        styles: { paddingTop: 16, paddingBottom: 8 },
      },
      {
        id: generateId(),
        type: 'paragraph',
        content:
          'Discover how leading teams are transforming their workflows and achieving remarkable results. The insights might surprise you.',
        styles: { paddingTop: 4, paddingBottom: 12 },
      },
      {
        id: generateId(),
        type: 'button',
        text: 'Read More',
        url: '#',
        variant: 'primary',
        styles: { paddingTop: 8, paddingBottom: 20, textAlign: 'left' },
        borderRadius: 8,
      },
      {
        id: generateId(),
        type: 'divider',
        style: 'solid',
        styles: { paddingTop: 8, paddingBottom: 8 },
      },
      {
        id: generateId(),
        type: 'heading3',
        content: 'Quick Updates',
        styles: { paddingTop: 12, paddingBottom: 8 },
      },
      {
        id: generateId(),
        type: 'paragraph',
        content:
          '• New integrations now available\n• Community event next Thursday\n• Product updates shipping this week',
        styles: { paddingTop: 4, paddingBottom: 16 },
      },
      {
        id: generateId(),
        type: 'divider',
        style: 'solid',
        styles: { paddingTop: 8, paddingBottom: 8 },
      },
      {
        id: generateId(),
        type: 'paragraph',
        content: 'See you next week with more updates.',
        styles: { paddingTop: 12, paddingBottom: 16 },
      },
    ],
    createdAt: new Date(),
  },
  {
    id: 'order-confirmation',
    name: 'Order Confirmation',
    description: 'Transactional order receipt',
    category: 'transactional',
    blocks: [
      {
        id: generateId(),
        type: 'heading1',
        content: 'Order Confirmed',
        styles: { paddingTop: 24, paddingBottom: 8 },
      },
      {
        id: generateId(),
        type: 'paragraph',
        content: "Thank you for your purchase. We're preparing your order now.",
        styles: { paddingTop: 4, paddingBottom: 16 },
      },
      {
        id: generateId(),
        type: 'divider',
        style: 'solid',
        styles: { paddingTop: 8, paddingBottom: 8 },
      },
      {
        id: generateId(),
        type: 'heading3',
        content: 'Order Details',
        styles: { paddingTop: 12, paddingBottom: 8 },
      },
      {
        id: generateId(),
        type: 'paragraph',
        content: 'Order #12345\nJanuary 9, 2026',
        styles: { paddingTop: 4, paddingBottom: 12 },
      },
      {
        id: generateId(),
        type: 'paragraph',
        content: 'Premium Plan — $99.00\nTax — $8.91\n\nTotal: $107.91',
        styles: { paddingTop: 4, paddingBottom: 16 },
      },
      {
        id: generateId(),
        type: 'button',
        text: 'View Order',
        url: '#',
        variant: 'primary',
        styles: { paddingTop: 8, paddingBottom: 20, textAlign: 'left' },
        borderRadius: 8,
      },
      {
        id: generateId(),
        type: 'divider',
        style: 'solid',
        styles: { paddingTop: 8, paddingBottom: 8 },
      },
      {
        id: generateId(),
        type: 'paragraph',
        content: "Estimated delivery: 3-5 business days. We'll send tracking info once it ships.",
        styles: { paddingTop: 12, paddingBottom: 16 },
      },
    ],
    createdAt: new Date(),
  },
  {
    id: 'product-launch',
    name: 'Product Launch',
    description: 'Announce a new product or feature',
    category: 'promotional',
    blocks: [
      {
        id: generateId(),
        type: 'image',
        src: '/modern-product-launch-announcement-with-gradient-b.jpg',
        alt: 'Product Launch',
        width: 100,
        styles: { paddingTop: 0, paddingBottom: 0 },
        borderRadius: 12,
      },
      {
        id: generateId(),
        type: 'heading1',
        content: 'Introducing something new',
        styles: { paddingTop: 24, paddingBottom: 8 },
      },
      {
        id: generateId(),
        type: 'paragraph',
        content:
          "We've been working on this for months, and it's finally here. A completely reimagined experience that we think you're going to love.",
        styles: { paddingTop: 4, paddingBottom: 16 },
      },
      {
        id: generateId(),
        type: 'heading3',
        content: "What's new",
        styles: { paddingTop: 8, paddingBottom: 8 },
      },
      {
        id: generateId(),
        type: 'paragraph',
        content:
          '• Faster performance across the board\n• New customization options\n• Seamless integrations with your tools\n• Improved collaboration features',
        styles: { paddingTop: 4, paddingBottom: 16 },
      },
      {
        id: generateId(),
        type: 'button',
        text: 'Try It Now',
        url: '#',
        variant: 'primary',
        styles: { paddingTop: 8, paddingBottom: 20, textAlign: 'left' },
        borderRadius: 8,
      },
      {
        id: generateId(),
        type: 'divider',
        style: 'solid',
        styles: { paddingTop: 8, paddingBottom: 8 },
      },
      {
        id: generateId(),
        type: 'paragraph',
        content: 'Available now for all users. No upgrade required.',
        styles: { paddingTop: 12, paddingBottom: 16 },
      },
    ],
    createdAt: new Date(),
  },
  {
    id: 'discount-promo',
    name: 'Special Offer',
    description: 'Limited-time discount promotion',
    category: 'promotional',
    blocks: [
      {
        id: generateId(),
        type: 'image',
        src: '/bold-sale-promotion-banner-50-percent-off-modern-d.jpg',
        alt: 'Special Offer',
        width: 100,
        styles: { paddingTop: 0, paddingBottom: 0 },
        borderRadius: 12,
      },
      {
        id: generateId(),
        type: 'heading1',
        content: '50% off everything',
        styles: { paddingTop: 24, paddingBottom: 8 },
      },
      {
        id: generateId(),
        type: 'paragraph',
        content:
          "For the next 48 hours only. This is our biggest sale of the year — don't miss it.",
        styles: { paddingTop: 4, paddingBottom: 16 },
      },
      {
        id: generateId(),
        type: 'heading3',
        content: "What's included",
        styles: { paddingTop: 8, paddingBottom: 8 },
      },
      {
        id: generateId(),
        type: 'paragraph',
        content:
          '• All products and plans\n• Premium features\n• Extended support\n• Works for new and existing customers',
        styles: { paddingTop: 4, paddingBottom: 16 },
      },
      {
        id: generateId(),
        type: 'button',
        text: 'Shop the Sale',
        url: '#',
        variant: 'primary',
        styles: { paddingTop: 8, paddingBottom: 20, textAlign: 'left' },
        borderRadius: 8,
      },
      {
        id: generateId(),
        type: 'divider',
        style: 'solid',
        styles: { paddingTop: 8, paddingBottom: 8 },
      },
      {
        id: generateId(),
        type: 'paragraph',
        content: 'Use code SAVE50 at checkout. Offer expires in 48 hours.',
        styles: { paddingTop: 12, paddingBottom: 16 },
      },
    ],
    createdAt: new Date(),
  },
  {
    id: 're-engagement',
    name: 'We Miss You',
    description: 'Win back inactive users',
    category: 'marketing',
    blocks: [
      {
        id: generateId(),
        type: 'heading1',
        content: "It's been a while",
        styles: { paddingTop: 24, paddingBottom: 8 },
      },
      {
        id: generateId(),
        type: 'paragraph',
        content:
          "We noticed you haven't stopped by recently. A lot has changed since you were last here, and we think you'll like what we've been building.",
        styles: { paddingTop: 4, paddingBottom: 16 },
      },
      {
        id: generateId(),
        type: 'divider',
        style: 'solid',
        styles: { paddingTop: 8, paddingBottom: 8 },
      },
      {
        id: generateId(),
        type: 'heading3',
        content: "What's new",
        styles: { paddingTop: 12, paddingBottom: 8 },
      },
      {
        id: generateId(),
        type: 'paragraph',
        content:
          '• Completely refreshed interface\n• New features you asked for\n• Faster and more reliable\n• Better support when you need it',
        styles: { paddingTop: 4, paddingBottom: 16 },
      },
      {
        id: generateId(),
        type: 'button',
        text: 'Come Back',
        url: '#',
        variant: 'primary',
        styles: { paddingTop: 8, paddingBottom: 20, textAlign: 'left' },
        borderRadius: 8,
      },
      {
        id: generateId(),
        type: 'divider',
        style: 'solid',
        styles: { paddingTop: 8, paddingBottom: 8 },
      },
      {
        id: generateId(),
        type: 'paragraph',
        content:
          "As a welcome back gift, enjoy 30% off your next purchase. We're glad you're here.",
        styles: { paddingTop: 12, paddingBottom: 16 },
      },
    ],
    createdAt: new Date(),
  },
];

export function TemplatesPanel() {
  const { state, dispatch } = useEditor();
  const [templates, setTemplates] = useState<Template[]>(defaultTemplates);
  const [isOpen, setIsOpen] = useState(false);
  const [saveName, setSaveName] = useState('');
  const [saveDescription, setSaveDescription] = useState('');
  const [isSaving, setIsSaving] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<
    'all' | 'starter' | 'marketing' | 'transactional' | 'promotional'
  >('all');

  const handleApplyTemplate = (template: Template) => {
    const clonedBlocks = template.blocks.map((block) => ({
      ...block,
      id: generateId(),
    }));

    dispatch({
      type: 'SET_DOCUMENT',
      payload: {
        ...state.document,
        blocks: clonedBlocks,
        updatedAt: new Date(),
      },
    });
    setIsOpen(false);
  };

  const handleSaveAsTemplate = () => {
    if (!saveName.trim()) return;

    const newTemplate: Template = {
      id: generateId(),
      name: saveName,
      description: saveDescription,
      category: 'starter',
      blocks: state.document.blocks.map((block) => ({ ...block })),
      createdAt: new Date(),
    };

    setTemplates([...templates, newTemplate]);
    setSaveName('');
    setSaveDescription('');
    setIsSaving(false);
  };

  const handleDeleteTemplate = (templateId: string) => {
    setTemplates(templates.filter((t) => t.id !== templateId));
  };

  const filteredTemplates =
    selectedCategory === 'all'
      ? templates
      : templates.filter((t) => t.category === selectedCategory);

  const categoryOptions = [
    { value: 'all', label: 'All' },
    { value: 'starter', label: 'Starter' },
    { value: 'marketing', label: 'Marketing' },
    { value: 'transactional', label: 'Transactional' },
    { value: 'promotional', label: 'Promotional' },
  ];

  return (
    <Sheet open={isOpen} onOpenChange={setIsOpen}>
      <SheetTrigger asChild>
        <Button variant="outline" size="sm" className="gap-2 bg-transparent">
          <LayoutTemplate className="h-4 w-4" />
          Templates
        </Button>
      </SheetTrigger>
      <SheetContent className="w-100 sm:w-120 overflow-y-auto p-2">
        <SheetHeader>
          <SheetTitle>Email Templates</SheetTitle>
          <SheetDescription>Start from a template or save your work.</SheetDescription>
        </SheetHeader>

        <div className="mt-6 space-y-6 px-2">
          {/* Save Current as Template */}
          <div className="p-4 border border-border rounded-xl bg-muted/30">
            {isSaving ? (
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="template-name" className="text-xs">
                    Name
                  </Label>
                  <Input
                    id="template-name"
                    value={saveName}
                    onChange={(e) => setSaveName(e.target.value)}
                    placeholder="My Template"
                    className="h-9"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="template-desc" className="text-xs">
                    Description
                  </Label>
                  <Input
                    id="template-desc"
                    value={saveDescription}
                    onChange={(e) => setSaveDescription(e.target.value)}
                    placeholder="What's it for?"
                    className="h-9"
                  />
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" onClick={() => setIsSaving(false)}>
                    Cancel
                  </Button>
                  <Button size="sm" onClick={handleSaveAsTemplate} disabled={!saveName.trim()}>
                    Save
                  </Button>
                </div>
              </div>
            ) : (
              <Button
                variant="outline"
                className="w-full gap-2 bg-transparent"
                onClick={() => setIsSaving(true)}
              >
                <Save className="h-4 w-4" />
                Save Current as Template
              </Button>
            )}
          </div>

          {/* Category Filter */}
          <div className="space-y-3">
            <h3 className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
              Browse
            </h3>
            <div className="flex flex-wrap gap-1.5">
              {categoryOptions.map((cat) => (
                <button
                  key={cat.value}
                  onClick={() => setSelectedCategory(cat.value as typeof selectedCategory)}
                  className={cn(
                    'px-3 py-1.5 text-sm rounded-lg transition-all',
                    selectedCategory === cat.value
                      ? 'bg-foreground text-background font-medium'
                      : 'bg-muted/50 text-muted-foreground hover:bg-muted hover:text-foreground',
                  )}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>

          {/* Template List */}
          <div className="space-y-2">
            {filteredTemplates.length === 0 ? (
              <p className="text-sm text-muted-foreground py-8 text-center">No templates found.</p>
            ) : (
              filteredTemplates.map((template) => (
                <div
                  key={template.id}
                  className={cn(
                    'p-4 border border-border rounded-xl cursor-pointer group',
                    'hover:border-foreground/20 hover:bg-muted/30 transition-all',
                  )}
                  onClick={() => handleApplyTemplate(template)}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <h4 className="font-medium text-sm">{template.name}</h4>
                        <span className="text-[10px] px-1.5 py-0.5 rounded bg-muted text-muted-foreground capitalize">
                          {template.category}
                        </span>
                      </div>
                      <p className="text-xs text-muted-foreground mt-1">{template.description}</p>
                    </div>
                    {!defaultTemplates.find((t) => t.id === template.id) && (
                      <Button
                        variant="ghost"
                        size="sm"
                        className="h-7 w-7 p-0 opacity-0 group-hover:opacity-100 transition-opacity"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleDeleteTemplate(template.id);
                        }}
                      >
                        <Trash2 className="h-3.5 w-3.5 text-destructive" />
                      </Button>
                    )}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}
