URL = "http://localhost:3000/api/v1/community"

for C in  1000 1500 2000 3000 4000 5000 10000; do
echo "===Testing with $C concurrent users ==="
ab -n 50000 -c $C -k "http://localhost:3000/api/v1/community" 2>&1 | grep -E "Concurrency level|Requests per second|Time per request|Failed requests|Complete requests"
echo ""
done
