.PHONY: build test demo grafico serve assets check clean

build:
	./bin/ara1309 --version

test:
	node --test tests/*.test.ts

demo:
	./bin/ara1309 demo

grafico:
	./bin/ara1309 grafico > assets/grafico.svg

serve:
	./bin/ara1309 serve

assets:
	python3 tools/make_assets.py
	./bin/ara1309 grafico > assets/grafico.svg

check: test
	./bin/ara1309 grafico > /tmp/ara1309-grafico-check.svg
	diff assets/grafico.svg /tmp/ara1309-grafico-check.svg
	./bin/ara1309 demo > /dev/null
	./bin/ara1309 plan exemplo/projetos.json > /dev/null

clean:
	rm -rf node_modules dist __pycache__ tools/__pycache__
