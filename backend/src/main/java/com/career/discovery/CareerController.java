
package com.career.discovery;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "*")   // allows your frontend to call this API
public class CareerController {

    @Autowired
    private CareerService careerService;

    // POST /api/match
    // Body: { "skills": ["HTML", "CSS", "JavaScript"] }
    @PostMapping("/match")
    public List<Career> matchCareers(@RequestBody SkillRequest request) {
        return careerService.getTopCareers(request.getSkills());
    }
}
