SELECT sc.client_id, sc.period, sc.source_amount, sc.fee_pct,
       ROUND(sc.source_amount * (1 - sc.fee_pct / 100.0), 2)
          AS expected_net_amount,
       d.distributed_amount,
       ROUND(
         d.distributed_amount -
         ROUND(sc.source_amount * (1 - sc.fee_pct / 100.0), 2),
         2
       ) AS difference
FROM SourceCalculations sc
JOIN Distributions d
  ON d.client_id = sc.client_id
 AND d.period = sc.period
WHERE ABS(
  ROUND(
    d.distributed_amount -
    ROUND(sc.source_amount * (1 - sc.fee_pct / 100.0), 2),
    2
  )
) > 0.01
ORDER BY sc.period, sc.client_id;
