
package com.interviewprep;

import com.interviewprep.repository.QuizResultRepository;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/results")
@CrossOrigin(origins = "http://127.0.0.1:5500")
public class QuizResultController {

    private final QuizResultRepository repository;

    public QuizResultController(QuizResultRepository repository) {
        this.repository = repository;
    }

    @PostMapping
    public QuizResult saveResult(@RequestBody QuizResult result) {
        return repository.save(result);
    }

    @GetMapping
    public List<QuizResult> getAllResults() {
        return repository.findAll();
    }
}
