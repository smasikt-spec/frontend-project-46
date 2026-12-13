# Вычислитель отличий (JS)

[![hexlet-check](https://github.com/smasikt-spec/frontend-project-46/actions/workflows/hexlet-check.yml/badge.svg)](https://github.com/smasikt-spec/frontend-project-46/actions)
[![Node CI](https://github.com/smasikt-spec/frontend-project-46/actions/workflows/node-ci.yml/badge.svg)](https://github.com/smasikt-spec/frontend-project-46/actions/workflows/node-ci.yml)

Узнаете, как создавать cli приложения, парсить и форматировать данные в json, yaml. Научитесь проектировать архитектуру приложений. А также писать unit-тесты.

Учебный проект Хекслета: https://ru.hexlet.io/programs/frontend
Как это должно работать: https://asciinema.org/a/Pe6QypnLEmFWssNAjCOJN1iii

## Стек

- JavaScript

## Установка

```bash
git clone https://github.com/smasikt-spec/frontend-project-46.git
cd frontend-project-46
npm install
npm link
```

## Использование

```bash
gendiff [options] <filepath1> <filepath2>
```

Поддерживаются входные форматы JSON и YAML. Сравнение двух JSON-файлов:

```bash
gendiff __tests__/__fixtures__/file1.json __tests__/__fixtures__/file2.json
```

```text
{
  - follow: false
    host: hexlet.io
  - proxy: 123.234.53.22
  - timeout: 50
  + timeout: 20
  + verbose: true
}
```

Формат вывода по умолчанию — `stylish`. Доступны также `plain` и `json`:

```bash
gendiff --format plain __tests__/__fixtures__/file1.json __tests__/__fixtures__/file2.json
gendiff --format json __tests__/__fixtures__/file1.json __tests__/__fixtures__/file2.json
```

Сравнение двух YAML-файлов выполняется так же:

```bash
gendiff __tests__/__fixtures__/file1.yaml __tests__/__fixtures__/file2.yaml
```

### Демонстрации

Сравнение двух JSON-файлов: <https://asciinema.org/a/7WazSHDjvn1anHIS>

[![asciicast JSON](https://asciinema.org/a/7WazSHDjvn1anHIS.svg)](https://asciinema.org/a/7WazSHDjvn1anHIS)

Сравнение двух плоских YAML-файлов: <https://asciinema.org/a/DKps5LGctg9i4FU7>

[![asciicast YAML](https://asciinema.org/a/DKps5LGctg9i4FU7.svg)](https://asciinema.org/a/DKps5LGctg9i4FU7)

Сравнение двух файлов с вложенной структурой на JSON и YAML: <https://asciinema.org/a/YOKkkniJjZSJEhVX>

[![asciicast recursive JSON and YAML](https://asciinema.org/a/YOKkkniJjZSJEhVX.svg)](https://asciinema.org/a/YOKkkniJjZSJEhVX)

Сравнение вложенных JSON- и YAML-файлов в формате `plain`: <https://asciinema.org/a/hxUbc9CbfSXPsJBN>

[![asciicast plain](https://asciinema.org/a/hxUbc9CbfSXPsJBN.svg)](https://asciinema.org/a/hxUbc9CbfSXPsJBN)

Сравнение JSON- и YAML-файлов в формате `json`: <https://asciinema.org/a/mj5D7WFBs2Etlges>

[![asciicast json](https://asciinema.org/a/mj5D7WFBs2Etlges.svg)](https://asciinema.org/a/mj5D7WFBs2Etlges)

---

<details>
<summary>Автоматические тесты Хекслета</summary>

Тесты запускаются на каждый коммит. За запуск отвечает файл `.github/workflows/hexlet-check.yml` — не удаляйте и не переименовывайте ни его, ни репозиторий.

</details>

## О Хекслете

[Хекслет](https://ru.hexlet.io/) — школа программирования: авторские программы обучения с практикой, поддержкой наставников и реальными проектами, которые остаются в резюме. Этот репозиторий — один из таких проектов.
