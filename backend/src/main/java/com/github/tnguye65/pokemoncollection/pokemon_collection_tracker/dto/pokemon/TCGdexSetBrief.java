package com.github.tnguye65.pokemoncollection.pokemon_collection_tracker.dto.pokemon;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;

@JsonIgnoreProperties(ignoreUnknown = true)
public class TCGdexSetBrief {
    private String id;
    private String name;
    private String logo;
    private String symbol;
    private TCGdexCardCount cardCount;

    public TCGdexSetBrief() {
    }

    public String getId() {
        return id;
    }

    public void setId(String id) {
        this.id = id;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getLogo() {
        return logo;
    }

    public void setLogo(String logo) {
        this.logo = logo;
    }

    public String getSymbol() {
        return symbol;
    }

    public void setSymbol(String symbol) {
        this.symbol = symbol;
    }

    public TCGdexCardCount getCardCount() {
        return cardCount;
    }

    public void setCardCount(TCGdexCardCount cardCount) {
        this.cardCount = cardCount;
    }
    
    @JsonIgnoreProperties(ignoreUnknown = true)
    public static class TCGdexCardCount {
        private Integer total;
        private Integer official;

        // For full sets
        private Integer firstEd;
        private Integer holo;
        private Integer normal;
        private Integer reverse;

        public TCGdexCardCount() {
        }

        public Integer getTotal() {
            return total;
        }

        public void setTotal(Integer total) {
            this.total = total;
        }

        public Integer getOfficial() {
            return official;
        }

        public void setOfficial(Integer official) {
            this.official = official;
        }

        public Integer getFirstEd() {
            return firstEd;
        }

        public void setFirstEd(Integer firstEd) {
            this.firstEd = firstEd;
        }

        public Integer getHolo() {
            return holo;
        }

        public void setHolo(Integer holo) {
            this.holo = holo;
        }

        public Integer getNormal() {
            return normal;
        }

        public void setNormal(Integer normal) {
            this.normal = normal;
        }

        public Integer getReverse() {
            return reverse;
        }

        public void setReverse(Integer reverse) {
            this.reverse = reverse;
        }
    }
    
    /**
     * Get high quality logo URL
     */
    public String getHighQualityLogoUrl() {
        if (logo == null) return null;
        return logo + "/high.png";
    }
    
    /**
     * Get high quality symbol URL
     */
    public String getHighQualitySymbolUrl() {
        if (symbol == null) return null;
        return symbol + "/high.png";
    }

}
