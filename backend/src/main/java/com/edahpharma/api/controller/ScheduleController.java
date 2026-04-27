package com.edahpharma.api.controller;

import com.edahpharma.api.model.Schedule;
import com.edahpharma.api.repository.ScheduleRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/schedules")
@RequiredArgsConstructor
public class ScheduleController {

    private final ScheduleRepository scheduleRepository;

    @GetMapping("/{entityType}/{entityId}")
    public ResponseEntity<List<Schedule>> getSchedules(@PathVariable String entityType, @PathVariable String entityId) {
        return ResponseEntity.ok(scheduleRepository.findByEntity(entityId, entityType.toUpperCase()));
    }

    @PostMapping("/{entityType}/{entityId}")
    public ResponseEntity<Void> updateSchedules(@PathVariable String entityType, @PathVariable String entityId, @RequestBody List<Schedule> schedules) {
        // Simple approach: delete all and re-save
        scheduleRepository.deleteByEntity(entityId, entityType.toUpperCase());
        for (Schedule schedule : schedules) {
            schedule.setId(null); // Ensure new IDs are generated since we deleted old ones
            schedule.setEntityId(entityId);
            schedule.setEntityType(entityType.toUpperCase());
            scheduleRepository.save(schedule);
        }
        return ResponseEntity.ok().build();
    }
}
