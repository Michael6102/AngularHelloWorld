import { Component, OnInit, HostListener } from '@angular/core';

export interface ImageItem {
  id: string;
  name: string;
  url: string;
  file?: File;
  size: number;
  uploadedAt: Date;
  type: string;
}

@Component({
  selector: 'app-image-workspace',
  templateUrl: './image-workspace.component.html',
  styleUrls: ['./image-workspace.component.css']
})
export class ImageWorkspaceComponent implements OnInit {
  images: ImageItem[] = [];
  filteredImages: ImageItem[] = [];
  selectedImage: ImageItem | null = null;
  searchQuery: string = '';
  viewMode: 'grid' | 'list' = 'grid';
  isViewerOpen: boolean = false;
  isDragOver: boolean = false;
  isLoading: boolean = false;

  constructor() { }

  ngOnInit(): void {
    // Load sample images or images from localStorage
    this.loadImages();
  }

  loadImages(): void {
    const saved = localStorage.getItem('imageWorkspace');
    if (saved) {
      this.images = JSON.parse(saved);
    } else {
      // Add some sample images for demonstration
      this.images = [];
    }
    this.filterImages();
  }

  saveImages(): void {
    localStorage.setItem('imageWorkspace', JSON.stringify(this.images));
  }

  filterImages(): void {
    if (!this.searchQuery.trim()) {
      this.filteredImages = [...this.images];
    } else {
      const query = this.searchQuery.toLowerCase();
      this.filteredImages = this.images.filter(img => 
        img.name.toLowerCase().includes(query)
      );
    }
  }

  onSearchChange(): void {
    this.filterImages();
  }

  toggleViewMode(): void {
    this.viewMode = this.viewMode === 'grid' ? 'list' : 'grid';
  }

  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      this.handleFiles(Array.from(input.files));
    }
  }

  handleFiles(files: File[]): void {
    this.isLoading = true;
    const imageFiles = files.filter(file => file.type.startsWith('image/'));
    
    imageFiles.forEach((file, index) => {
      const reader = new FileReader();
      reader.onload = (e: any) => {
        const imageItem: ImageItem = {
          id: Date.now().toString() + index,
          name: file.name,
          url: e.target.result,
          file: file,
          size: file.size,
          uploadedAt: new Date(),
          type: file.type
        };
        this.images.unshift(imageItem);
        this.filterImages();
        this.saveImages();
        if (index === imageFiles.length - 1) {
          this.isLoading = false;
        }
      };
      reader.readAsDataURL(file);
    });
  }

  @HostListener('dragover', ['$event'])
  onDragOver(event: DragEvent): void {
    event.preventDefault();
    event.stopPropagation();
    this.isDragOver = true;
  }

  @HostListener('dragleave', ['$event'])
  onDragLeave(event: DragEvent): void {
    event.preventDefault();
    event.stopPropagation();
    this.isDragOver = false;
  }

  @HostListener('drop', ['$event'])
  onDrop(event: DragEvent): void {
    event.preventDefault();
    event.stopPropagation();
    this.isDragOver = false;

    if (event.dataTransfer?.files) {
      this.handleFiles(Array.from(event.dataTransfer.files));
    }
  }

  openImageViewer(image: ImageItem): void {
    this.selectedImage = image;
    this.isViewerOpen = true;
    document.body.style.overflow = 'hidden';
  }

  closeImageViewer(): void {
    this.isViewerOpen = false;
    this.selectedImage = null;
    document.body.style.overflow = '';
  }

  navigateImage(direction: 'prev' | 'next'): void {
    if (!this.selectedImage) return;
    
    const currentIndex = this.filteredImages.findIndex(img => img.id === this.selectedImage!.id);
    let newIndex: number;
    
    if (direction === 'prev') {
      newIndex = currentIndex > 0 ? currentIndex - 1 : this.filteredImages.length - 1;
    } else {
      newIndex = currentIndex < this.filteredImages.length - 1 ? currentIndex + 1 : 0;
    }
    
    this.selectedImage = this.filteredImages[newIndex];
  }

  deleteImage(image: ImageItem, event: Event): void {
    event.stopPropagation();
    if (confirm(`Are you sure you want to delete "${image.name}"?`)) {
      this.images = this.images.filter(img => img.id !== image.id);
      this.filterImages();
      this.saveImages();
      if (this.selectedImage?.id === image.id) {
        this.closeImageViewer();
      }
    }
  }

  formatFileSize(bytes: number): string {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i];
  }

  formatDate(date: Date): string {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  }

  @HostListener('window:keydown', ['$event'])
  handleKeyboard(event: KeyboardEvent): void {
    if (this.isViewerOpen) {
      if (event.key === 'Escape') {
        this.closeImageViewer();
      } else if (event.key === 'ArrowLeft') {
        this.navigateImage('prev');
      } else if (event.key === 'ArrowRight') {
        this.navigateImage('next');
      }
    }
  }
}