import type { StudioDocument } from '../schema/document';

/**
 * The Layout Engine is responsible for preparing the document for rendering,
 * either in the dynamic Editor view or the Paginated Preview view.
 * 
 * For the Web MVP using CSS Paged Media, this engine handles mapping
 * block types to their respective CSS classes and break rules.
 */
export class LayoutEngine {
  private document: StudioDocument;

  constructor(document: StudioDocument) {
    this.document = document;
  }

  /**
   * Returns CSS classes necessary for pagination control of a specific block type.
   */
  getPaginationStyles(blockType: string): string {
    switch (blockType) {
      case 'heading':
        return 'break-after-avoid break-inside-avoid';
      case 'image':
      case 'table':
      case 'diagram':
      case 'math':
      case 'code':
      case 'callout':
        return 'break-inside-avoid my-4';
      case 'paragraph':
      case 'quote':
      case 'checklist':
      case 'columns':
        return 'break-inside-auto my-2';
      case 'divider':
        return 'break-before-auto my-6';
      default:
        return 'break-inside-auto';
    }
  }

  /**
   * Generates global print styles for the document based on its theme and metadata.
   */
  getGlobalPrintStyles(): string {
    const { theme } = this.document;
    
    // In a full implementation, this would generate styles from the theme's design language.
    let styles = `
      @page {
        size: A4;
        margin: 20mm;
      }
      
      @media print {
        body {
          -webkit-print-color-adjust: exact;
          print-color-adjust: exact;
        }
      }
    `;

    if (theme === 'academic') {
      styles += `
        .document-container {
          font-family: "Times New Roman", serif;
          line-height: 2;
        }
      `;
    } else if (theme === 'magazine') {
      styles += `
        .document-container {
          font-family: "Inter", sans-serif;
          line-height: 1.5;
        }
      `;
    }

    return styles;
  }
}
