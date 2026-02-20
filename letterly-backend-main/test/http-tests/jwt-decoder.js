/**
 * JWT Token Decoder for Letterly API Testing
 * 
 * Usage: node jwt-decoder.js "YOUR_JWT_TOKEN_HERE"
 */

const exampleToken = 'eyJraWQiOiJoSEZrb1diRktPSG16b0NCYjN4bVRGTndyMlNoazhjVHJWSWRWUXk1TFpjPSIsImFsZyI6IlJTMjU2In0.eyJzdWIiOiJlNDU4ZjQ5OC0wMGMxLTcwNDYtMzc0ZC03ZGY1NzlkYWMxNWMiLCJpc3MiOiJodHRwczpcL1wvY29nbml0by1pZHAudXMtZWFzdC0xLmFtYXpvbmF3cy5jb21cL3VzLWVhc3QtMV9pSWRyeWg2WHkiLCJjbGllbnRfaWQiOiIycDhkamNwNmk3ZXFhZGcxYzI2NzM4azk4ZiIsIm9yaWdpbl9qdGkiOiI2MGU5MWMxOC0zY2YxLTQ4YjgtOWVjNS1jMzhlY2E2MDY1MWUiLCJldmVudF9pZCI6IjcyYTNhMjcyLTgzZDAtNDRhOS1hZjg1LTAwNzAzMDc1NTBlOCIsInRva2VuX3VzZSI6ImFjY2VzcyIsInNjb3BlIjoiYXdzLmNvZ25pdG8uc2lnbmluLnVzZXIuYWRtaW4iLCJhdXRoX3RpbWUiOjE3NTM3NTE0OTIsImV4cCI6MTc1Mzc1NTA5MiwiaWF0IjoxNzUzNzUxNDkyLCJqdGkiOiJiZjY0N2M0ZS01ZTM5LTRiZjQtOTNmMS1lMDkzYjI2YWY4ZDUiLCJ1c2VybmFtZSI6ImU0NThmNDk4LTAwYzEtNzA0Ni0zNzRkLTdkZjU3OWRhYzE1YyJ9.Qq2CEuH2KRoJjXeUOF_7IDIFgeyRRy2NwGQXjnQXtuuyyltqvmZmu528fvTiktMNRaFg8hF28JtBc1UiI3wEfByBVTyVuVsMaPYdJVuj8sSJlFkEs1bJklIMyjqDXja6n5z89Z5-NOP4CGpv31piQDfpX9gUsQB6tbPHQtmV-kweYY-7d6AzmvcCseat3hPLUU42do-9n6ijHCy99df7WePWx5TMK56BNVfWyKKTXQqJPZg8bOOp4ueIw5iqiCVqpZ7DOxVkgSMouxJrw0m8gyma6XWlBsF6XUukTx1eh6URCpNVyUyV9UOYzNsXqeuIlcuUOuSbxj8MXlCRcIIfbyA';

function decodeJWT(token) {
  try {
    const parts = token.split('.');
    if (parts.length !== 3) {
      throw new Error('Invalid JWT token format');
    }

    const header = JSON.parse(Buffer.from(parts[0], 'base64url').toString());
    const payload = JSON.parse(Buffer.from(parts[1], 'base64url').toString());
    const signature = parts[2];

    return { header, payload, signature };
  } catch (error) {
    console.error('Error decoding JWT:', error.message);
    return null;
  }
}

function analyzeToken(token) {
  console.log('🔍 JWT Token Analysis');
  console.log('=====================\n');
  
  const decoded = decodeJWT(token);
  if (!decoded) {
    console.log('❌ Failed to decode token');
    return;
  }

  console.log('📋 Header:');
  console.log(JSON.stringify(decoded.header, null, 2));
  
  console.log('\n📋 Payload:');
  console.log(JSON.stringify(decoded.payload, null, 2));
  
  console.log('\n⏰ Time Information:');
  if (decoded.payload.iat) {
    console.log(`Issued At: ${new Date(decoded.payload.iat * 1000).toISOString()}`);
  }
  if (decoded.payload.exp) {
    console.log(`Expires At: ${new Date(decoded.payload.exp * 1000).toISOString()}`);
    const now = Math.floor(Date.now() / 1000);
    const isExpired = now > decoded.payload.exp;
    console.log(`Is Expired: ${isExpired ? '❌ YES' : '✅ NO'}`);
    
    if (!isExpired) {
      const timeLeft = decoded.payload.exp - now;
      const hoursLeft = Math.floor(timeLeft / 3600);
      const minutesLeft = Math.floor((timeLeft % 3600) / 60);
      console.log(`Time Left: ${hoursLeft}h ${minutesLeft}m`);
    }
  }

  console.log('\n👤 User Information:');
  if (decoded.payload.sub) {
    console.log(`Subject (User ID): ${decoded.payload.sub}`);
  }
  if (decoded.payload.username) {
    console.log(`Username: ${decoded.payload.username}`);
  }

  console.log('\n✅ Analysis Complete');
}

if (require.main === module) {
  const tokenToAnalyze = process.argv[2] || exampleToken;
  
  if (process.argv[2]) {
    console.log('🎯 Analyzing provided token...\n');
  } else {
    console.log('🎯 Analyzing example token...\n');
    console.log('Usage: node jwt-decoder.js "YOUR_JWT_TOKEN_HERE"\n');
  }
  
  analyzeToken(tokenToAnalyze);
}

module.exports = { decodeJWT, analyzeToken }; 