const employees = [
  { id: 1, name: "Ahmed", department: "Sales", salary: 8500, experience: 5, performance: 4.7, isActive: true },
  { id: 2, name: "Sara", department: "Marketing", salary: 9200, experience: 3, performance: 4.1, isActive: false },
  { id: 3, name: "Omar", department: "IT", salary: 12500, experience: 6, performance: 4.8, isActive: true },
  { id: 4, name: "Laila", department: "Sales", salary: 7800, experience: 2, performance: 3.9, isActive: true },
  { id: 5, name: "Mostafa", department: "IT", salary: 14000, experience: 8, performance: 4.9, isActive: true },
  { id: 6, name: "Heba", department: "HR", salary: 6900, experience: 4, performance: 4.3, isActive: false },
  { id: 7, name: "Khaled", department: "Marketing", salary: 10200, experience: 7, performance: 4.6, isActive: true },
  { id: 8, name: "Mona", department: "HR", salary: 8000, experience: 5, performance: 4.5, isActive: true },
];

/////////////////map method + filter////////////
const highPerformanceEmployees = employees.filter(employee => employee.isActive && employee.performance >= 4.5);
                                        

function usingMethods (maps , reduces){

console.log("Employees with increases:📈")

maps = employees.map((employee) =>  console.log (`✅Name : ${employee.name} , Department: ${employee.department} , Salary after increase: ${(employee.salary + (employee.salary * 0.1) )}` ) );

reduces = employees.reduce((total,employee) => (total + employee.salary ) / 2 , 0 )
console.log("Average Salary:📊")
console.log(reduces)

}

usingMethods(highPerformanceEmployees,highPerformanceEmployees)


/////////////////find method///////////////

const maxPerformance = Math.max(...employees.map(employee => employee.performance));
const highestPerformance = employees.find(employee => employee.performance === maxPerformance);
console.log("Highest Performance Employee:⭐")
console.log(highestPerformance)

////////////////reduce method///////////////////////

const highestPerformances = employees.reduce((max, employee) => {
  return employee.performance > max.performance ? employee : max;
});
console.log("Highest Performance Employee:⭐")
console.log(highestPerformances);