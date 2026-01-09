'use client';

import { useState } from 'react';
import { useEditor } from '@/lib/email-editor/editor-context';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Download, Copy, Check } from 'lucide-react';
import type { Block } from '@/lib/email-editor/types';

export function HtmlExport() {
  const { state } = useEditor();
  const [copied, setCopied] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  const generateBlockHtml = (block: Block): string => {
    const theme = state.activeTheme;

    switch (block.type) {
      case 'paragraph':
        return `<p style="font-family: ${theme.typography.fontFamily}; font-size: ${theme.typography.baseFontSize}; line-height: ${theme.typography.lineHeight}; color: ${block.themeOverrides?.color || theme.colors.text}; margin: ${theme.spacing.small} 0; text-align: ${block.styles?.textAlign || 'left'};">${block.content || '&nbsp;'}</p>`;

      case 'heading1':
      case 'heading2':
      case 'heading3': {
        const tag = block.type.replace('heading', 'h');
        const fontSize =
          block.type === 'heading1'
            ? theme.typography.h1FontSize
            : block.type === 'heading2'
              ? theme.typography.h2FontSize
              : theme.typography.h3FontSize;
        return `<${tag} style="font-family: ${theme.typography.fontFamily}; font-size: ${fontSize}; font-weight: 700; line-height: 1.2; color: ${block.themeOverrides?.color || theme.colors.text}; margin: ${theme.spacing.medium} 0 ${theme.spacing.small} 0; text-align: ${block.styles?.textAlign || 'left'};">${block.content || '&nbsp;'}</${tag}>`;
      }

      case 'button':
        return `<table role="presentation" cellspacing="0" cellpadding="0" border="0" style="margin: ${theme.spacing.medium} auto;">
  <tr>
    <td style="text-align: ${block.styles?.textAlign || 'center'};">
      <a href="${block.url}" style="display: inline-block; background-color: ${block.themeOverrides?.backgroundColor || theme.button.backgroundColor}; color: ${block.themeOverrides?.color || theme.button.textColor}; border-radius: ${theme.button.borderRadius}; padding: ${theme.button.padding}; font-family: ${theme.typography.fontFamily}; font-size: ${theme.typography.baseFontSize}; font-weight: 600; text-decoration: none;">${block.text}</a>
    </td>
  </tr>
</table>`;

      case 'image':
        return block.src
          ? `<img src="${block.src}" alt="${block.alt}" style="max-width: 100%; height: auto; display: block; margin: ${theme.spacing.medium} auto;" />`
          : '';

      case 'divider':
        return `<hr style="border: none; border-top: ${theme.divider.thickness} ${block.style || 'solid'} ${theme.divider.color}; margin: ${theme.spacing.medium} 0;" />`;

      case 'spacer':
        return `<div style="height: ${block.height}px; line-height: ${block.height}px; font-size: ${block.height}px;">&nbsp;</div>`;

      case 'columns2':
      case 'columns3': {
        const columnCount = block.type === 'columns2' ? 2 : 3;
        const columnWidth = Math.floor(100 / columnCount);
        return `<table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="margin: ${theme.spacing.medium} 0;">
  <tr>
    ${block.columns
      .map(
        (column) => `<td width="${columnWidth}%" style="vertical-align: top; padding: 0 8px;">
      ${column.blocks.map((childBlock) => generateBlockHtml(childBlock)).join('\n      ')}
    </td>`,
      )
      .join('\n    ')}
  </tr>
</table>`;
      }

      default:
        return '';
    }
  };

  const generateFullHtml = (): string => {
    const theme = state.activeTheme;
    const bodyContent = state.document.blocks.map((block) => generateBlockHtml(block)).join('\n');

    return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta http-equiv="X-UA-Compatible" content="IE=edge">
  <title>${state.document.name}</title>
  <!--[if mso]>
  <noscript>
    <xml>
      <o:OfficeDocumentSettings>
        <o:PixelsPerInch>96</o:PixelsPerInch>
      </o:OfficeDocumentSettings>
    </xml>
  </noscript>
  <![endif]-->
  <style>
    /* Reset styles */
    body, table, td, p, a, li, blockquote {
      -webkit-text-size-adjust: 100%;
      -ms-text-size-adjust: 100%;
    }
    table, td {
      mso-table-lspace: 0pt;
      mso-table-rspace: 0pt;
    }
    img {
      -ms-interpolation-mode: bicubic;
      border: 0;
      height: auto;
      line-height: 100%;
      outline: none;
      text-decoration: none;
    }
    body {
      margin: 0 !important;
      padding: 0 !important;
      width: 100% !important;
    }
  </style>
</head>
<body style="margin: 0; padding: 0; background-color: #f4f4f4;">
  <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%" style="background-color: #f4f4f4;">
    <tr>
      <td align="center" style="padding: 20px 0;">
        <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="600" style="max-width: 600px; background-color: ${theme.colors.background};">
          <tr>
            <td style="padding: 40px 30px;">
              ${bodyContent}
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
  };

  const handleCopy = async () => {
    await navigator.clipboard.writeText(generateFullHtml());
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    const html = generateFullHtml();
    const blob = new Blob([html], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${state.document.name.toLowerCase().replace(/\s+/g, '-')}.html`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" size="sm" className="gap-2 bg-transparent">
          <Download className="h-4 w-4" />
          Export
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-3xl max-h-[80vh] overflow-hidden flex flex-col">
        <DialogHeader>
          <DialogTitle>Export Email HTML</DialogTitle>
          <DialogDescription>
            Copy or download the email-safe HTML code. This output is optimized for email client
            compatibility.
          </DialogDescription>
        </DialogHeader>

        <div className="flex gap-2 mb-4">
          <Button variant="outline" onClick={handleCopy} className="gap-2 bg-transparent">
            {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
            {copied ? 'Copied!' : 'Copy HTML'}
          </Button>
          <Button onClick={handleDownload} className="gap-2">
            <Download className="h-4 w-4" />
            Download HTML
          </Button>
        </div>

        <div className="flex-1 overflow-auto border border-border rounded-md">
          <pre className="p-4 text-xs font-mono bg-muted/30 overflow-x-auto">
            <code>{generateFullHtml()}</code>
          </pre>
        </div>
      </DialogContent>
    </Dialog>
  );
}
