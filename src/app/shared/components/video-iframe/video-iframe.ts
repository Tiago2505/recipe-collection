import { Component, inject, input } from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';

import { Utils } from '../../../meals/Class/utils.class';

@Component({
  selector: 'video-iframe',
  imports: [],
  templateUrl: './video-iframe.html',
})
export class VideoIframe {
  private sanitizer = inject(DomSanitizer);

  urlVideo = input.required<string>();

  urlSecure(): SafeResourceUrl | null {
    if (!this.urlVideo()) return null;
    return Utils.secureUrl(this.urlVideo(), this.sanitizer);
  }
}
