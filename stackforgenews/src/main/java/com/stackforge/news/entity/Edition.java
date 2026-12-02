package com.stackforge.news.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "editions")
public class Edition {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "edition_id")
    private Integer editionId;

    @Column(name = "name", nullable = false, unique = true, length = 50)
    private String name;

    @Column(name = "region_code", nullable = false, length = 10)
    private String regionCode;

    public Edition() {}

    public Integer getEditionId() { return editionId; }
    public void setEditionId(Integer editionId) { this.editionId = editionId; }

    public String getName() { return name; }
    public void setName(String name) { this.name = name; }

    public String getRegionCode() { return regionCode; }
    public void setRegionCode(String regionCode) { this.regionCode = regionCode; }
}