@regression
Feature: Client distribution status

  As a QA engineer
  I want to validate the client distribution status flow
  So that clients receive accurate and reliable distribution information

  Background:
    Given the distribution status service is mocked locally

  @smoke @positive
  Scenario: Retrieve a completed distribution
    When I check the distribution status for client "C001" and period "2026-06"
    Then the response status should be 200
    And the distribution status should be "COMPLETED"
    And the distributed amount should be 9800.00

  @regression @positive
  Scenario: Retrieve a pending distribution
    When I check the distribution status for client "C002" and period "2026-06"
    Then the response status should be 200
    And the distribution status should be "PENDING"

  @regression @negative
  Scenario: Retrieve a failed distribution
    When I check the distribution status for client "C003" and period "2026-06"
    Then the response status should be 200
    And the distribution status should be "FAILED"

  @regression @negative
  Scenario: Reject an invalid client ID
    When I check the distribution status for client "C999" and period "2026-06"
    Then the response status should be 404
    And the error message should be "Distribution not found"

  @regression @negative
  Scenario: Reject a missing period
    When I check the distribution status for client "C001" and period ""
    Then the response status should be 400
    And the error message should be "clientId and period are required"
