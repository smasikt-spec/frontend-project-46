.PHONY: install lint test test-coverage start help

install:
	npm install

lint:
	npm run lint

test:
	npm run test

test-coverage:
	npm run test:coverage

start:
	node bin/gendiff.js

help:
	node bin/gendiff.js -h
