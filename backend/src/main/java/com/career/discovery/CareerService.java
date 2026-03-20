package com.career.discovery;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.ArrayList;
import java.util.List;

@Service
public class CareerService {

    @Autowired
    private CareerRepository careerRepository;

    public List<Career> getTopCareers(List<String> skills) {
        List<Object[]> rows = careerRepository.findTopMatchingCareers(skills);
        List<Career> result = new ArrayList<>();

        for (Object[] row : rows) {
            Career c = new Career();
            c.setId(((Number) row[0]).intValue());
            c.setTitle((String) row[1]);
            c.setDescription((String) row[2]);
            c.setSalary_india((String) row[3]);
            c.setSalary_global((String) row[4]);
            c.setRoadmap((String) row[5]);
            c.setMatchCount(((Number) row[6]).intValue());
            c.setTotalSkills(((Number) row[7]).intValue());
            result.add(c);
        }

        return result;
    }
}