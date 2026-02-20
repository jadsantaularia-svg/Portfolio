#!/usr/bin/env python3

import requests
import sys
import json
from datetime import datetime
import time

class JadsantaulariaAPITester:
    def __init__(self, base_url="https://design-flux-3d.preview.emergentagent.com"):
        self.base_url = base_url
        self.api_base = f"{base_url}/api"
        self.tests_run = 0
        self.tests_passed = 0
        self.test_results = []

    def log_result(self, name, success, details=None, response_data=None):
        """Log test result"""
        self.tests_run += 1
        if success:
            self.tests_passed += 1
            
        result = {
            "test_name": name,
            "success": success,
            "details": details or "",
            "response_data": response_data,
            "timestamp": datetime.now().isoformat()
        }
        self.test_results.append(result)
        
        status = "✅ PASSED" if success else "❌ FAILED"
        print(f"\n{status} - {name}")
        if details:
            print(f"   {details}")
        if response_data and isinstance(response_data, dict) and not success:
            print(f"   Response: {json.dumps(response_data, indent=2)[:200]}...")

    def run_test(self, name, method, endpoint, expected_status, data=None, expected_content=None):
        """Run a single API test"""
        url = f"{self.api_base}/{endpoint}" if endpoint else self.api_base
        headers = {'Content-Type': 'application/json'}

        try:
            if method == 'GET':
                response = requests.get(url, headers=headers, timeout=10)
            elif method == 'POST':
                response = requests.post(url, json=data, headers=headers, timeout=10)
            else:
                raise ValueError(f"Unsupported method: {method}")

            success = response.status_code == expected_status
            response_json = None
            
            try:
                response_json = response.json()
            except:
                response_json = {"raw_response": response.text[:500]}

            details = f"Status: {response.status_code} (expected {expected_status})"
            
            if expected_content and success:
                # Check if expected content is in response
                response_str = json.dumps(response_json).lower()
                if expected_content.lower() not in response_str:
                    success = False
                    details += f" | Missing expected content: {expected_content}"

            self.log_result(name, success, details, response_json)
            return success, response_json

        except requests.exceptions.RequestException as e:
            self.log_result(name, False, f"Network error: {str(e)}")
            return False, {"error": str(e)}
        except Exception as e:
            self.log_result(name, False, f"Test error: {str(e)}")
            return False, {"error": str(e)}

    def test_root_endpoint(self):
        """Test the root API endpoint"""
        return self.run_test(
            "Root API Endpoint",
            "GET", 
            "",
            200,
            expected_content="Hello World"
        )

    def test_status_endpoints(self):
        """Test status check endpoints"""
        # Test GET status
        success1, _ = self.run_test(
            "Get Status Checks",
            "GET",
            "status",
            200
        )

        # Test POST status with sample data
        test_status_data = {
            "client_name": f"test_client_{int(time.time())}"
        }
        
        success2, response = self.run_test(
            "Create Status Check",
            "POST",
            "status", 
            200,
            data=test_status_data,
            expected_content="client_name"
        )

        return success1 and success2

    def test_contact_form_submission(self):
        """Test contact form submission"""
        # Valid contact submission
        contact_data = {
            "name": "Test User",
            "email": "test@example.com", 
            "message": "This is a test message for the portfolio website contact form.",
            "company": "Test Company",
            "phone": "+1234567890"
        }

        success1, response1 = self.run_test(
            "Submit Valid Contact Form",
            "POST",
            "contact",
            200,
            data=contact_data,
            expected_content="test@example.com"
        )

        # Test missing required fields
        invalid_contact = {
            "name": "Test User"
            # Missing email and message
        }

        success2, response2 = self.run_test(
            "Submit Invalid Contact Form (Missing Fields)",
            "POST",
            "contact", 
            422,  # Validation error expected
            data=invalid_contact
        )

        # Test invalid email format
        invalid_email_contact = {
            "name": "Test User",
            "email": "invalid-email",
            "message": "Test message"
        }

        success3, response3 = self.run_test(
            "Submit Invalid Contact Form (Bad Email)",
            "POST",
            "contact",
            422,  # Validation error expected  
            data=invalid_email_contact
        )

        return success1 and success2 and success3

    def test_get_contacts(self):
        """Test getting contact submissions"""
        return self.run_test(
            "Get Contact Submissions",
            "GET",
            "contacts",
            200
        )

    def run_all_tests(self):
        """Run all backend API tests"""
        print("=" * 60)
        print("🚀 TESTING JADSANTAULARIA & CO PORTFOLIO BACKEND APIs")
        print("=" * 60)
        print(f"📍 Base URL: {self.base_url}")
        print(f"🔗 API Base: {self.api_base}")
        
        # Test individual endpoints
        print("\n📋 Running API Tests...")
        
        self.test_root_endpoint()
        self.test_status_endpoints()
        self.test_contact_form_submission()
        self.test_get_contacts()

        # Summary
        print("\n" + "=" * 60)
        print("📊 BACKEND TEST SUMMARY")
        print("=" * 60)
        print(f"✅ Tests Passed: {self.tests_passed}")
        print(f"❌ Tests Failed: {self.tests_run - self.tests_passed}")
        print(f"📈 Success Rate: {(self.tests_passed/self.tests_run)*100:.1f}%")
        
        if self.tests_passed == self.tests_run:
            print("🎉 All backend tests PASSED!")
            return True
        else:
            print("⚠️  Some backend tests FAILED!")
            print("\n🔍 Failed Tests:")
            for result in self.test_results:
                if not result["success"]:
                    print(f"   • {result['test_name']}: {result['details']}")
            return False

def main():
    tester = JadsantaulariaAPITester()
    success = tester.run_all_tests()
    
    # Save detailed results
    try:
        with open('/app/backend_test_results.json', 'w') as f:
            json.dump(tester.test_results, f, indent=2)
        print(f"\n💾 Detailed results saved to: /app/backend_test_results.json")
    except Exception as e:
        print(f"⚠️  Could not save results: {e}")
    
    return 0 if success else 1

if __name__ == "__main__":
    sys.exit(main())