echo "Removing old docker container..."
(docker stop dishboard-dev-task-db && docker kill dishboard-dev-task-db || :) && (docker rm dishboard-dev-task-db || :)

echo "Creating a new instance..."
docker run \
    --name dishboard-dev-task-db \
    -e POSTGRES_PASSWORD=postgres \
    -e PGPASSWORD=postgres \
    -p 5430:5432 \
    -d postgres

echo "Waiting for the database to start..."
sleep 5

echo "Creating the database..."
echo "CREATE DATABASE dev;" | docker exec -i dishboard-dev-task-db psql -U postgres

echo "Enabling UUID extension..."
echo "CREATE EXTENSION IF NOT EXISTS \"uuid-ossp\";" | docker exec -i dishboard-dev-task-db psql -U postgres -d dev

echo "\l" | docker exec -i dishboard-dev-task-db psql -U postgres
