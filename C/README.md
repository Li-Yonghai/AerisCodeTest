# Xero API Questions & Answers

## C1. How would you prove that our Xero API connection is working before checking invoices?
We can use a simple resource endpoint such as:
- `GET https://api.xero.com/api.xro/2.0/TaxRates`
- `GET https://api.xero.com/api.xro/2.0/BrandingThemes`

Steps to validate the connection:
1. Send a valid GET request with proper authentication and tenant ID.
2. Check for a **HTTP 200 OK** successful response status code.
3. Ensure the API returns valid data and no errors or exceptions.

---

## C2. If /connections works but GET /Invoices fails, what would you check?
I would check the following:
- Invoice access permissions (scope) for the OAuth 2.0 token.
- Tenant ID (organisation ID) is correct in the request header.
- Rate limits such as API minute or daily limits reached.
- Data access issues like no invoices exist, or user permissions are restricted.
- Request format such as missing headers, incorrect Accept type, or invalid parameters.

---

## C3. What endpoint would you call to check invoices?
To check invoices, we call the dedicated invoice endpoint:
- `GET /Invoices`

---

## C4. How would you check one specific invoice?
Specify the unique invoice ID at the end of the URL, for example:
- `https://api.xero.com/api.xro/2.0/Invoices/INV-000394`

---

## C5. If the invoice API returns 429, how should the backend handle it?
Exceeding a rate limit will result in an HTTP 429 (too many requests) response. It will include an `X-Rate-Limit-Problem` header telling you which limit you have reached.

If you have exceeded the minute or daily limit you will also receive a `Retry-After` http header that tells you how many seconds to wait before making another request. 
Requests are counted against a fixed window which will reset at different times for each tenant. 
It is important to use the `Retry-After` header to know when you can start making calls again.