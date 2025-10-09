package com.github.tnguye65.pokemoncollection.pokemon_collection_tracker.dto.pokemon;

import java.util.List;

public class PaginatedCardResponse {
    // The actual data
    private List<TCGdexCardBrief> cards;
    
    // Current state
    private int currentPage;        // What page user is on (1, 2, 3...)
    private int itemsPerPage;       // How many items per page (20, 50, etc.)
    
    // Total counts
    private long totalItems;        // Total number of cards matching search
    private int totalPages;         // Total number of pages available
    
    // Navigation helpers (optional but useful)
    private boolean hasNext;        // Is there a next page?
    private boolean hasPrevious;    // Is there a previous page?
    private boolean isFirst;        // Is this the first page?
    private boolean isLast;         // Is this the last page?

    public PaginatedCardResponse() {
    }

    public PaginatedCardResponse(List<TCGdexCardBrief> cards, int currentPage, int itemsPerPage, long totalItems, int totalPages) {
        this.cards = cards;
        this.currentPage = currentPage;
        this.itemsPerPage = itemsPerPage;
        this.totalItems = totalItems;
        this.totalPages = totalPages;
        this.hasNext = currentPage < totalPages;
        this.hasPrevious = currentPage > 1;
        this.isFirst = currentPage == 1;
        this.isLast = currentPage == totalPages;
    }

    public List<TCGdexCardBrief> getCards() {
        return cards;
    }

    public void setCards(List<TCGdexCardBrief> cards) {
        this.cards = cards;
    }

    public int getCurrentPage() {
        return currentPage;
    }

    public void setCurrentPage(int currentPage) {
        this.currentPage = currentPage;
    }

    public int getItemsPerPage() {
        return itemsPerPage;
    }

    public void setItemsPerPage(int itemsPerPage) {
        this.itemsPerPage = itemsPerPage;
    }

    public long getTotalItems() {
        return totalItems;
    }

    public void setTotalItems(long totalItems) {
        this.totalItems = totalItems;
    }

    public int getTotalPages() {
        return totalPages;
    }

    public void setTotalPages(int totalPages) {
        this.totalPages = totalPages;
    }

    public boolean isHasNext() {
        return hasNext;
    }

    public void setHasNext(boolean hasNext) {
        this.hasNext = hasNext;
    }

    public boolean isHasPrevious() {
        return hasPrevious;
    }

    public void setHasPrevious(boolean hasPrevious) {
        this.hasPrevious = hasPrevious;
    }

    public boolean isFirst() {
        return isFirst;
    }

    public void setFirst(boolean first) {
        isFirst = first;
    }

    public boolean isLast() {
        return isLast;
    }

    public void setLast(boolean last) {
        isLast = last;
    }
}
