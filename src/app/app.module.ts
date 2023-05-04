import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { RouteReuseStrategy } from '@angular/router';

import { IonicModule, IonicRouteStrategy} from '@ionic/angular';

//import { IonicStorageModule } from '@ionic/storage';

import { AppComponent } from './app.component';
import { AppRoutingModule } from './app-routing.module';
import {HttpClientModule, HTTP_INTERCEPTORS} from "@angular/common/http";
import { CookieService } from 'ngx-cookie-service';
import { AuthInterceptor } from './core/interceptor/auth.interceptor';
import { DocumentViewer, DocumentViewerOptions } from '@ionic-native/document-viewer/ngx';
import { FileTransfer, FileTransferObject } from '@ionic-native/file-transfer/ngx';
import { File } from '@ionic-native/file/ngx';




/*import { UpdatePilotePipe } from './core/models/update-pilote.pipe';*/

@NgModule({
  declarations: [AppComponent, ],
  imports: [BrowserModule, IonicModule.forRoot(), AppRoutingModule, HttpClientModule, BrowserModule,
    ],
  providers: [{ provide: RouteReuseStrategy, useClass: IonicRouteStrategy },
          CookieService,DocumentViewer,FileTransfer,File,
          {
         provide:HTTP_INTERCEPTORS,
         useClass:AuthInterceptor,
          multi:true
  }],
  bootstrap: [AppComponent],
})
export class AppModule {}
