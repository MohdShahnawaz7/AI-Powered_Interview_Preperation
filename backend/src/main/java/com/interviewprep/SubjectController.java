
package com.interviewprep;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.Arrays;
import java.util.List;

@RestController
@CrossOrigin(origins = "http://127.0.0.1:5500")
public class SubjectController {

    @GetMapping("/api/subjects")
    public List<String> getSubjects() {

        return Arrays.asList(
            "Java Programming",
            "DBMS",
            "Operating System",
            "Computer Networks"
        );
    }
}