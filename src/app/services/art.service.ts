import { Injectable } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { Observable, map } from "rxjs";
import { environment } from "../../environments/environment";
import { Obra, Artista, MuseoData } from "../models/museo";

@Injectable({ providedIn: 'root'})
export class ArtService {
    constructor (private http: HttpClient) {}

    getMuseo(): Observable<MuseoData> {
        return this.http.get<MuseoData>(environment.dataUrl)
    }

    getObras(): Observable<Obra[]> {
        return this.getMuseo().pipe(map((datos)=> datos.obras))
    }

    getArtistas(): Observable<Artista[]> {
        return this.getMuseo().pipe(map((datos)=> datos.artistas))
    }
}