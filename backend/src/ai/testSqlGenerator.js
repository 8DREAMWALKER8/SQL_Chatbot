const { generateSql } = require("./sqlGenerator");

const queryPlan1 = {
    metric: "revenue",
    dimensions: ["product"]
};

const queryPlanWithoutDimension = {
    metric: "revenue",
    dimensions: []
};

const queryPlan2= {
    metric: "revenue",
    dimensions: ["product"],
    timeFilter: {
        type: "relative",
        value: 6,
        unit: "month"
    }
};

const monthlyPlan = {
    metric: "revenue",
    dimensions: ["product"],
    timeGranularity: "month"
};

const weeklyPlan = {
    metric: "revenue",
    dimensions: ["product"],
    timeGranularity: "week"
};

const dailyPlan = {
    metric: "revenue",
    dimensions: [],
    timeGranularity: "day"
};

const yearlyPlan = {
    metric: "revenue",
    dimensions: [],
    timeGranularity: "year"
};

const noTimePlan = {
    metric: "revenue",
    dimensions: ["product"]
};

console.log(generateSql({
    "metric": "revenue",
    "dimensions": [
        "product",
        "category"
    ],
    "timeGranularity": "month"
}));

generateSql(monthlyPlan);
generateSql(weeklyPlan);
generateSql(dailyPlan);
generateSql(yearlyPlan);
generateSql(noTimePlan);


console.log(generateSql(queryPlan1));
console.log(generateSql(queryPlanWithoutDimension));
console.log(generateSql(queryPlan2));
 

