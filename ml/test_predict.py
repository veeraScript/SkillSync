from main import predict_metrics, UserSurvey, ResumeScores
import sys

def test_predictions():
    print("--- Test 1: With Soft Skills, Low Salary ---")
    data1 = UserSurvey(
        experience=5,
        skills=["Python", "Leadership", "Agile", "SQL"],
        currentLevel="Mid",
        location="Bangalore",
        currentSalary=500000,  # low
        certifications=1,
        resumeScores=ResumeScores(impact=80, depth=80, demand=85)
    )
    result1 = predict_metrics(data1)
    print("Market Salary:", result1['predictedMarketSalary'])

    print("-")
    print("--- Test 2: Without Soft Skills, Low Salary ---")
    data2 = UserSurvey(
        experience=5,
        skills=["Python", "SQL"],
        currentLevel="Mid",
        location="Bangalore",
        currentSalary=500000,
        certifications=1,
        resumeScores=ResumeScores(impact=80, depth=80, demand=85)
    )
    result2 = predict_metrics(data2)
    print("Market Salary:", result2['predictedMarketSalary'])

    assert result1['predictedMarketSalary'] > result2['predictedMarketSalary'], "Expected soft skills to boost market salary"

    print("-")
    print("--- Test 3: With Soft Skills, High Salary (Decoupling Test) ---")
    data3 = UserSurvey(
        experience=5,
        skills=["Python", "Leadership", "Agile", "SQL"],
        currentLevel="Mid",
        location="Bangalore",
        currentSalary=5000000,  # very high
        certifications=1,
        resumeScores=ResumeScores(impact=80, depth=80, demand=85)
    )
    result3 = predict_metrics(data3)
    print("Market Salary:", result3['predictedMarketSalary'])
    
    assert result1['predictedMarketSalary'] == result3['predictedMarketSalary'], "Expected market salary to remain constant regardless of current base salary"

    print("-")
    print("ALL TESTS PASSED: Logic looks solid!")

if __name__ == "__main__":
    test_predictions()
