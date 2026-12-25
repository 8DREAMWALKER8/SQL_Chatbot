const {semanticLayer} =require("./semanticLayer");

function generateSql(queryPlan){
    const metricDefinition = semanticLayer.metrics[queryPlan.metric];
 

    const selectExpressions = [];
    const groupByExpressions = [];

    if(queryPlan.dimensions){
    
        for (const dimension of queryPlan.dimensions){
         const dimensionDefinition = semanticLayer.dimensions[dimension];

         selectExpressions.push(...dimensionDefinition.columns);

         groupByExpressions.push(...dimensionDefinition.columns);

        }
    }


    let whereClause = "";

    if(queryPlan.timeFilter){
        
        const timeFilter = queryPlan.timeFilter;
        
        whereClause = `
            WHERE ${metricDefinition.dateColumn} >= DATEADD(${timeFilter.unit}, -${timeFilter.value}, GETDATE())`
    }

    let timeExpression = "";

    if(queryPlan.timeGranularity){
        const granularityDefinition = semanticLayer.dimensions.time.granularities[queryPlan.timeGranularity];

        const sqlExpressionValue = granularityDefinition.sqlExpression;

        const replacedSqlExpression = sqlExpressionValue.replace("{dateColumn}", metricDefinition.dateColumn);

        timeExpression = replacedSqlExpression;
    }
    console.log("Time Expression:", timeExpression);

    if(timeExpression){
        selectExpressions.push(`${timeExpression} AS periodStart`);
        groupByExpressions.push(timeExpression);
    }
    selectExpressions.push(
    `${metricDefinition.expression} AS ${queryPlan.metric}`
);
    console.log("SELECT:", selectExpressions);
    console.log("GROUP BY:", groupByExpressions);

    return;

    const sql = `
    SELECT 
        ${selectDimension}
        ${metricDefinition.expression} AS ${queryPlan.metric}
    FROM ${metricDefinition.sourceView}
    ${whereClause}
    ${groupByClause};
    `;
 
    return sql;

}

module.exports = {
    generateSql
};