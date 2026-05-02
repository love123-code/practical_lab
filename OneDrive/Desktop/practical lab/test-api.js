const http = require('http');

const BASE_URL = 'http://localhost:3000';


function makeRequest(method, path, data = null) {
  return new Promise((resolve, reject) => {
    const url = new URL(path, BASE_URL);
    const options = {
      method,
      hostname: url.hostname,
      port: url.port,
      path: url.pathname,
      headers: {
        'Content-Type': 'application/json',
      },
    };

    const req = http.request(options, (res) => {
      let body = '';
      res.on('data', (chunk) => (body += chunk));
      res.on('end', () => {
        try {
          const json = JSON.parse(body);
          resolve({ status: res.statusCode, data: json });
        } catch (e) {
          resolve({ status: res.statusCode, data: body });
        }
      });
    });

    req.on('error', reject);

    if (data) {
      req.write(JSON.stringify(data));
    }
    req.end();
  });
}

async function runTests() {
  console.log('=== Course Enrollment API Test Suite ===\n');
  let testCourseId = null;

  try {
   
    console.log('Test 1: POST /courses - Create course');
    const courseData = {
      courseName: 'Web Development Bootcamp',
      trainer: 'John Smith',
      duration: 12,
      fees: 4500
    };
    const postResponse = await makeRequest('POST', '/courses', courseData);
    console.log('Status:', postResponse.status);
    console.log('Response:', JSON.stringify(postResponse.data, null, 2));

    if (postResponse.status === 201 && postResponse.data.success) {
      testCourseId = postResponse.data.data._id;
      console.log('✓ Course created with ID:', testCourseId);
    } else {
      console.log('✗ Failed to create course');
    }
    console.log('');

  
    console.log('Test 2: POST /courses - Validation (missing fields)');
    const invalidData = {
      courseName: '',
      trainer: '',
      duration: 0,
      fees: -100
    };
    const validationResponse = await makeRequest('POST', '/courses', invalidData);
    console.log('Status:', validationResponse.status);
    console.log('Response:', JSON.stringify(validationResponse.data, null, 2));

    if (validationResponse.status === 400 && !validationResponse.data.success) {
      console.log('✓ Validation working correctly');
    } else {
      console.log('✗ Validation not working as expected');
    }
    console.log('');

    // Wait a moment
    await new Promise(resolve => setTimeout(resolve, 500));

    // Test 3: GET /courses - Get all courses
    console.log('Test 3: GET /courses - Get all courses');
    const getAllResponse = await makeRequest('GET', '/courses');
    console.log('Status:', getAllResponse.status);
    console.log('Response:', JSON.stringify(getAllResponse.data, null, 2));

    if (getAllResponse.status === 200 && getAllResponse.data.success) {
      console.log('✓ Fetched all courses successfully');
    } else {
      console.log('✗ Failed to fetch courses');
    }
    console.log('');

    // Test 4: GET /courses/:id - Get single course
    if (testCourseId) {
      console.log('Test 4: GET /courses/:id - Get single course');
      const getOneResponse = await makeRequest('GET', `/courses/${testCourseId}`);
      console.log('Status:', getOneResponse.status);
      console.log('Response:', JSON.stringify(getOneResponse.data, null, 2));

      if (getOneResponse.status === 200 && getOneResponse.data.success) {
        console.log('✓ Fetched single course successfully');
      } else {
        console.log('✗ Failed to fetch single course');
      }
      console.log('');
    }

    // Test 5: PUT /courses/:id - Update course
    if (testCourseId) {
      console.log('Test 5: PUT /courses/:id - Update course');
      const updateData = {
        fees: 5500,
        duration: 14
      };
      const updateResponse = await makeRequest('PUT', `/courses/${testCourseId}`, updateData);
      console.log('Status:', updateResponse.status);
      console.log('Response:', JSON.stringify(updateResponse.data, null, 2));

      if (updateResponse.status === 200 && updateResponse.data.success) {
        console.log('✓ Updated course successfully');
      } else {
        console.log('✗ Failed to update course');
      }
      console.log('');
    }

    // Test 6: GET /courses/cheap - Get courses under 5000
    console.log('Test 6: GET /courses/cheap - Get cheap courses');
    const cheapResponse = await makeRequest('GET', '/courses/cheap');
    console.log('Status:', cheapResponse.status);
    console.log('Response:', JSON.stringify(cheapResponse.data, null, 2));

    if (cheapResponse.status === 200 && cheapResponse.data.success) {
      console.log('✓ Fetched cheap courses successfully');
    } else {
      console.log('✗ Failed to fetch cheap courses');
    }
    console.log('');

    // Test 7: DELETE /courses/:id - Delete course
    if (testCourseId) {
      console.log('Test 7: DELETE /courses/:id - Delete course');
      const deleteResponse = await makeRequest('DELETE', `/courses/${testCourseId}`);
      console.log('Status:', deleteResponse.status);
      console.log('Response:', JSON.stringify(deleteResponse.data, null, 2));

      if (deleteResponse.status === 200 && deleteResponse.data.success) {
        console.log('✓ Deleted course successfully');
      } else {
        console.log('✗ Failed to delete course');
      }
      console.log('');
    }

    // Test 8: Verify deletion
    if (testCourseId) {
      console.log('Test 8: GET /courses/:id - Verify deletion');
      const verifyResponse = await makeRequest('GET', `/courses/${testCourseId}`);
      console.log('Status:', verifyResponse.status);

      if (verifyResponse.status === 404) {
        console.log('✓ Course properly deleted (404 as expected)');
      } else {
        console.log('✗ Course still exists or error occurred');
      }
      console.log('');
    }

    console.log('=== All tests completed ===');
    process.exit(0);
  } catch (error) {
    console.error('Test error:', error);
    process.exit(1);
  }
}

setTimeout(runTests, 2000);
