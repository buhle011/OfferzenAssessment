SELECT period, ROUND(SUM(distributed_amount), 2) AS total_distributed_amount
FROM Distributions
GROUP BY period
ORDER BY period;
