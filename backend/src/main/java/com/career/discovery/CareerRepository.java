package com.career.discovery;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import java.util.List;

public interface CareerRepository extends JpaRepository<Career, Integer> {

    @Query(value = """
        SELECT c.id, c.title, c.description, c.salary_india, c.salary_global,
               c.roadmap,
               COUNT(DISTINCT s.id) AS matched,
               (SELECT COUNT(*) FROM career_skills cs3 WHERE cs3.career_id = c.id) AS total
        FROM careers c
        JOIN career_skills cs ON cs.career_id = c.id
        JOIN skills s ON s.id = cs.skill_id
        WHERE s.name IN (:skills)
        GROUP BY c.id, c.title, c.description, c.salary_india, c.salary_global, c.roadmap
        ORDER BY matched DESC
        LIMIT 3
        """, nativeQuery = true)
    List<Object[]> findTopMatchingCareers(@Param("skills") List<String> skills);
}