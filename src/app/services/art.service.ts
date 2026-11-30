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

    getFavoritos(): Obra[]{
        return this.favoritos
    }

    private favoritos: Obra[] = [];

    esFavorita(obra: Obra): boolean {
        return this.favoritos.some((f) => f.id === obra.id);
    }

    alternarFavorito(obra: Obra): boolean {
        const yaEs = this.esFavorita(obra);
        if (yaEs) {
            this.favoritos = this.favoritos.filter((f) => f.id !== obra.id);
        } else {
            this.favoritos.push(obra);
        }
        return !yaEs;
    }
}