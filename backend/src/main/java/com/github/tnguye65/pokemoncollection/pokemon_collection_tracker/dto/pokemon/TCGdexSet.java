package com.github.tnguye65.pokemoncollection.pokemon_collection_tracker.dto.pokemon;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import com.github.tnguye65.pokemoncollection.pokemon_collection_tracker.dto.pokemon.subs.TCGdexLegal;

@JsonIgnoreProperties(ignoreUnknown = true)
public class TCGdexSet extends TCGdexSetBrief {

    private TCGdexLegal legal;
    private String releaseDate;
    private TCGdexSerieBrief serie;

    public TCGdexSet() {
        super();
    }

    public TCGdexLegal getLegal() {
        return legal;
    }

    public void setLegal(TCGdexLegal legal) {
        this.legal = legal;
    }

    public String getReleaseDate() {
        return releaseDate;
    }

    public void setReleaseDate(String releaseDate) {
        this.releaseDate = releaseDate;
    }

    public TCGdexSerieBrief getSerie() {
        return serie;
    }

    public void setSerie(TCGdexSerieBrief serie) {
        this.serie = serie;
    }
    
}
