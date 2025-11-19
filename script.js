// Check employee
function validateEmployee(emp) {
  if (typeof emp.baseSalary !== "number" || emp.baseSalary < 0) return false;
  if (typeof emp.bonus !== "number" || emp.bonus < 0) return false;
  if (
    typeof emp.taxPercent !== "number" ||
    emp.taxPercent < 0 ||
    emp.taxPercent > 50
  )
    return false;

  return true;
}

// CalculateSalary
function calculateSalary(employee) {
  const gross = employee.baseSalary + employee.bonus;
  const taxAmount = (gross * employee.taxPercent) / 100;
  const net = gross - taxAmount;

  return {
    name: employee.name,
    baseSalary: employee.baseSalary,
    bonus: employee.bonus,
    taxPercent: employee.taxPercent,
    grossSalary: gross,
    tax: taxAmount,
    netSalary: net,
  };
}

for (let i = 0; i < employees.length; i++) {
  const emp = employees[i];

  if (!validateEmployee(emp)) {
    console.log(`Invalid data for ${emp.name}`);
    continue;
  }

  const result = calculateSalary(emp);

  console.log(
    `----- ${result.name} -----\n` +
      `Gross Salary: ${result.grossSalary}\n` +
      `Tax: ${result.tax}\n` +
      `Net Salary: ${result.netSalary}\n`
  );
}

// GetAllSalaryReports
function getAllSalaryReports() {
  const reports = [];

  for (let i = 0; i < employees.length; i++) {
    const emp = employees[i];

    if (!validateEmployee(emp)) {
      reports.push({
        name: emp.name,
        error: "Invalid employee data",
      });
      continue;
    }

    const result = calculateSalary(emp);
    reports.push(result);
  }

  return reports;
}

console.log(getAllSalaryReports());
