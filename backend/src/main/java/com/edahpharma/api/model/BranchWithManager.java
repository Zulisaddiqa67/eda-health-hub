package com.edahpharma.api.model;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class BranchWithManager {
    private Branch branch;
    private String managerId;
    private String managerName;
    private String managerPhone;
}
