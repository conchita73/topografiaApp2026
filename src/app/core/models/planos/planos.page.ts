
import { HttpClient } from '@angular/common/http';
import { Component, Input, OnInit } from '@angular/core';
import { ActivatedRoute, Router} from '@angular/router';
import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';
import { ObrasService } from '../../services/obras.service';
import { Obra } from '../obras/obra.model';
import { Plano } from '../obras/obra.model';
import { AuthService } from '../../services/auth.service';
import { JsonPipe } from '@angular/common';
import { DocumentViewer, DocumentViewerOptions } from '@ionic-native/document-viewer/ngx';
import { FileTransfer, FileTransferObject } from '@ionic-native/file-transfer/ngx';
import { File } from '@ionic-native/file/ngx';

//import { DocumentViewer, DocumentViewerOptions } from '@ionic-native/document-viewer';



@Component({
  selector: 'app-planos',
  templateUrl: './planos.page.html',
  styleUrls: ['./planos.page.scss'],
})
export class PlanosPage implements OnInit {
  planos$:Observable<Plano[]>;
  id:any;
  uuid: string;
  obra_id:number;
   usuario={};
  obra={};
  plano:Plano;
  urldocumento: string;
  



  constructor(
    private route:ActivatedRoute,
    private router: Router,
    private obrasService:ObrasService,
    private http:HttpClient,
    private document:DocumentViewer,
    private fileTransfer: FileTransfer, 
    private file: File
  ) { 
    this.usuario=JSON.parse(localStorage.getItem('user'));
    this.obra=JSON.parse(localStorage.getItem('obra'));
  }

  ngOnInit() {
    this.obra_id=this.route.snapshot.params['obra_id'];
    console.log("pruebaplano"+this.obra_id);

    
    /*this.tramo_id= this.tramo.id;*/
   this.planos$ =this.obrasService.getPlanosObra(this.obra_id).pipe(
      tap(planos=> { 
        console.log("pruebaplanos2"+planos);
        
         return planos;
          
      }))
   
  }
  verPDF(url: string) {
    this.urldocumento='http://localhost/topografia/storage/app/public/archivos/planos/obra1/'+url;
    console.log(this.urldocumento);
    const options: DocumentViewerOptions = {
      title: 'My PDF',
      openWith: { enabled: true },
      print: { enabled: true },
      bookmarks: { enabled: true },
      search: { enabled: true },
      autoClose: { onPause: true },
      documentView: { closeLabel: '' }
    }
    this.document.viewDocument(this.urldocumento, 'application/pdf', options);
  }

  descargarPDF(url: string) {
    this.urldocumento='http://localhost/topografia/storage/app/public/archivos/planos/obra1/'+url;
    const fileTransfer: FileTransferObject = this.fileTransfer.create();
  
    fileTransfer.download(this.urldocumento, this.file.dataDirectory + 'archivo.pdf').then((entry) => {
      console.log('download complete: ' + entry.toURL());
    }, (error) => {
      console.log('download error: ' + error);
    });
  }

}
