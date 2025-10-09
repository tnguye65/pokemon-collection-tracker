package com.github.tnguye65.pokemoncollection.pokemon_collection_tracker.dto.pokemon;

import java.util.List;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;

@JsonIgnoreProperties(ignoreUnknown = true)
public class TCGdexSerie extends TCGdexSerieBrief {
    private String releaseDate;
    private String logo;
    private List<TCGdexSetBrief> sets;

    public TCGdexSerie() {
        super();
    }

    public String getReleaseDate() {
        return releaseDate;
    }

    public void setReleaseDate(String releaseDate) {
        this.releaseDate = releaseDate;
    }

    public String getLogo() {
        return logo;
    }

    public void setLogo(String logo) {
        this.logo = logo;
    }

    public List<TCGdexSetBrief> getSets() {
        return sets;
    }

    public void setSets(List<TCGdexSetBrief> sets) {
        this.sets = sets;
    }
    
}
