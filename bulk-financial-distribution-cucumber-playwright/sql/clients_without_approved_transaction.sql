SELECT d.distribution_id, d.client_id, c.client_name, d.period,
       d.distributed_amount, d.status
FROM Distributions d
JOIN Clients c ON c.client_id = d.client_id
LEFT JOIN Transactions t
  ON t.distribution_id = d.distribution_id
 AND t.status = 'APPROVED'
WHERE t.transaction_id IS NULL
ORDER BY d.period, d.client_id;
