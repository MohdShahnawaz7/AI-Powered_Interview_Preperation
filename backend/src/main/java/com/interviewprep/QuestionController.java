
package com.interviewprep;

import com.interviewprep.repository.QuestionRepository;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/questions")
@CrossOrigin(origins = "http://127.0.0.1:5500")
public class QuestionController {

    private final QuestionRepository repository;

    public QuestionController(QuestionRepository repository) {
        this.repository = repository;
    }

    // Get questions with optional topic and difficulty filters
    @GetMapping
    public List<Question> getQuestions(
            @RequestParam String subject,
            @RequestParam(required = false) String topic,
            @RequestParam(required = false) String difficulty) {

        if (topic != null && difficulty != null) {
            return repository
                    .findBySubjectNameIgnoreCaseAndTopicIgnoreCaseAndDifficultyIgnoreCase(
                            subject, topic, difficulty);
        }

        if (topic != null) {
            return repository
                    .findBySubjectNameIgnoreCaseAndTopicIgnoreCase(
                            subject, topic);
        }

        if (difficulty != null) {
            return repository
                    .findBySubjectNameIgnoreCaseAndDifficultyIgnoreCase(
                            subject, difficulty);
        }

        return repository.findBySubjectNameIgnoreCase(subject);
    }

    // Get unique topics by subject
    @GetMapping("/topics")
    public List<String> getTopics(
            @RequestParam String subject) {

        return repository.findDistinctTopicsBySubjectName(subject);
    }
}
