SELECT sc.client_id, sc.period,
       ROUND(sc.source_amount, 2) AS source_amount,
       ROUND(d.distributed_amount, 2) AS distributed_amount,
       ROUND(d.distributed_amount - sc.source_amount, 2) AS difference
FROM SourceCalculations sc
JOIN Distributions d
  ON d.client_id = sc.client_id
 AND d.period = sc.period
WHERE ABS(ROUND(d.distributed_amount - sc.source_amount, 2)) > 0.01
ORDER BY sc.period, sc.client_id;
