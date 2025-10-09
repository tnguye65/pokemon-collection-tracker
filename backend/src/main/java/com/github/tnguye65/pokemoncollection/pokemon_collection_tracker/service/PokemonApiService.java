package com.github.tnguye65.pokemoncollection.pokemon_collection_tracker.service;

import java.util.Arrays;
import java.util.Collections;
import java.util.List;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestClientException;
import org.springframework.web.client.RestTemplate;

import com.github.tnguye65.pokemoncollection.pokemon_collection_tracker.config.TCGdexApiProperties;
import com.github.tnguye65.pokemoncollection.pokemon_collection_tracker.dto.pokemon.PaginatedCardResponse;
import com.github.tnguye65.pokemoncollection.pokemon_collection_tracker.dto.pokemon.TCGdexCard;
import com.github.tnguye65.pokemoncollection.pokemon_collection_tracker.dto.pokemon.TCGdexCardBrief;
import com.github.tnguye65.pokemoncollection.pokemon_collection_tracker.dto.pokemon.TCGdexSet;
import com.github.tnguye65.pokemoncollection.pokemon_collection_tracker.dto.pokemon.TCGdexSetBrief;

@Service
public class PokemonApiService {

    private static final Logger logger = LoggerFactory.getLogger(PokemonApiService.class);

    private final RestTemplate restTemplate;
    private final TCGdexApiProperties apiProperties;

    @Autowired
    public PokemonApiService(RestTemplate restTemplate, TCGdexApiProperties apiProperties) {
        this.restTemplate = restTemplate;
        this.apiProperties = apiProperties;
    }

    
    public List<TCGdexCardBrief> searchCardsRaw(String name) {
        if (name == null || name.trim().isEmpty()) {
            logger.warn("Search attempted with empty or null name");
            return Collections.emptyList();
        }
        try {
            String url = apiProperties.getBaseUrl() + "/cards?name=" + name;
            logger.info("Searching cards with URL: {}", url);

            TCGdexCardBrief[] cardsArray = restTemplate.getForObject(url, TCGdexCardBrief[].class);
            if (cardsArray == null || cardsArray.length == 0) {
                logger.info("No cards found for name: {}", name);
                return Collections.emptyList();
            }

            List<TCGdexCardBrief> cards = Arrays.asList(cardsArray);
            logger.info("Found {} cards for search term: {}", cards.size(), name);
            return cards;

        } catch (RestClientException e) {
            logger.error("Error occurred while searching for cards with name '{}': {}", name, e.getMessage());
            throw e;
        }
    }

    public PaginatedCardResponse searchCardsPaginated(String name, int page, int itemsPerPage) {
        if (name == null || name.trim().isEmpty()) {
            logger.warn("Search attempted with empty or null name");
            return new PaginatedCardResponse();
        }
        try {
            String countUrl = apiProperties.getBaseUrl() + "/cards?name=" + name;
            logger.info("Fetching total count with URL: {}", countUrl);
            TCGdexCardBrief[] allCards = restTemplate.getForObject(countUrl, TCGdexCardBrief[].class);
            int totalItems = (allCards != null) ? allCards.length : 0;
            int totalPages = (int) Math.ceil((double) totalItems / itemsPerPage);

            String url = apiProperties.getBaseUrl() + "/cards?name=" + name 
                + "&pagination:page=" + page
                + "&pagination:itemsPerPage=" + itemsPerPage;
            logger.info("Searching cards with URL: {}", url);

            TCGdexCardBrief[] cardsArray = restTemplate.getForObject(url, TCGdexCardBrief[].class);
            if (cardsArray == null || cardsArray.length == 0) {
                logger.info("No cards found for name: {}", name);
                return new PaginatedCardResponse();
            }

            List<TCGdexCardBrief> cards = Arrays.asList(cardsArray);
            logger.info("Found {} cards for search term: {}", cards.size(), name);
            return new PaginatedCardResponse(
                cards, 
                page, 
                itemsPerPage, 
                totalItems, 
                totalPages
            );

        } catch (RestClientException e) {
            logger.error("Error occurred while searching for cards with name '{}': {}", name, e.getMessage());
            throw e;
        }
    }

    public TCGdexCard getCard(String cardId) {
        if (cardId == null || cardId.trim().isEmpty()) {
            logger.warn("Search attempted with empty or null name");
            return null;
        }
        try {
            String url = apiProperties.getBaseUrl() + "/cards/" + cardId.trim();
            logger.info("Fetching card with URL: {}", url);

            TCGdexCard card = restTemplate.getForObject(url, TCGdexCard.class);
            if (card == null) {
                logger.info("No card found for ID: {}", cardId);
                return null;
            }

            logger.info("Found card: {} for ID: {}", card.getName(), cardId);
            return card;

        } 
        
        catch (RestClientException e) {
            logger.error("Error occurred while fetching card with ID '{}': {}", cardId, e.getMessage());

            Throwable cause = e.getMostSpecificCause();
            if (cause instanceof com.fasterxml.jackson.databind.JsonMappingException jme) {
                logger.error("Deserialization error details: {} at path: {}", jme.getOriginalMessage(), jme.getPathReference());
            }
            
            // Check if it's a deserialization error
            if (e.getMessage().contains("extracting response")) {
                logger.warn("Deserialization failed for card ID '{}'. The API response structure may not match our DTO.", cardId);
                // You could try to fetch as a generic Map or JsonNode to see the actual structure
            }
            
            throw e;
        }
    }

    public List<TCGdexSetBrief> searchSetsRaw(String name) {
        if (name == null || name.trim().isEmpty()) {
            logger.warn("Search attempted with empty or null name");
            return Collections.emptyList();
        }
        try {
            String url = apiProperties.getBaseUrl() + "/sets?name=" + name;
            logger.info("Searching sets with URL: {}", url);

            TCGdexSetBrief[] setsArray = restTemplate.getForObject(url, TCGdexSetBrief[].class);
            if (setsArray == null || setsArray.length == 0) {
                logger.info("No sets found for name: {}", name);
                return Collections.emptyList();
            }

            List<TCGdexSetBrief> sets = Arrays.asList(setsArray);
            logger.info("Found {} sets for search term: {}", sets.size(), name);
            return sets;

        } catch (RestClientException e) {
            logger.error("Error occurred while searching for sets with name '{}': {}", name, e.getMessage());
            throw e;
        }
    }

    public List<TCGdexSetBrief> searchSetsPaginated(String name, int page, int itemsPerPage) {
        if (name == null || name.trim().isEmpty()) {
            logger.warn("Search attempted with empty or null name");
            return Collections.emptyList();
        }
        try {
            String url = apiProperties.getBaseUrl() + "/sets?name=" + name 
                + "&pagination:page=" + page
                + "&pagination:itemsPerPage=" + itemsPerPage;
            logger.info("Searching sets with URL: {}", url);

            TCGdexSetBrief[] setsArray = restTemplate.getForObject(url, TCGdexSetBrief[].class);
            if (setsArray == null || setsArray.length == 0) {
                logger.info("No sets found for name: {}", name);
                return Collections.emptyList();
            }

            List<TCGdexSetBrief> sets = Arrays.asList(setsArray);
            logger.info("Found {} sets for search term: {}", sets.size(), name);
            return sets;

        } catch (RestClientException e) {
            logger.error("Error occurred while searching for sets with name '{}': {}", name, e.getMessage());
            throw e;
        }
    }

    public TCGdexSet getSet(String setId) {
        if (setId == null || setId.trim().isEmpty()) {
            logger.warn("Search attempted with empty or null name");
            return null;
        }
        try {
            String url = apiProperties.getBaseUrl() + "/sets/" + setId.trim();
            logger.info("Fetching set with URL: {}", url);

            TCGdexSet set = restTemplate.getForObject(url, TCGdexSet.class);
            if (set == null) {
                logger.info("No set found for ID: {}", setId);
                return null;
            }

            logger.info("Found set: {} for ID: {}", set.getName(), setId);
            return set;

        } catch (RestClientException e) {
            logger.error("Error occurred while fetching set with ID '{}': {}", setId, e.getMessage());
            throw e;
        }
    }

    public List<TCGdexSetBrief> getAllSets() {
        try {
            String url = apiProperties.getBaseUrl() + "/sets/";
            logger.info("Fetching all sets with URL: {}", url);

            TCGdexSetBrief[] setsArray = restTemplate.getForObject(url, TCGdexSetBrief[].class);
            if (setsArray == null || setsArray.length == 0) {
                return Collections.emptyList();
            }

            List<TCGdexSetBrief> sets = Arrays.asList(setsArray);
            logger.info("Found {} sets", sets.size());
            return sets;
        } catch (RestClientException e) {
            logger.error("Error occurred while fetching all sets");
            throw e;
        }
    }
}