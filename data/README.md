# Sample data

Everything here is fictional. Use it to build the flow with realistic content.

## Invoices

In Mexico, a supplier invoice (CFDI) is an XML file, often sent with a PDF. Users upload either one, or a photo.

| File | What it is |
|---|---|
| `invoices/invoice-a-papeleria-lumbre.pdf` and `.xml` | A clean digital invoice. Total $18,336.40 |
| `invoices/invoice-b-transportes-cerro-alto.pdf` | A crooked scan. Total $56,260.00 |
| `invoices/invoice-c-agencia-brujula.pdf` | A digital invoice. Total $29,000.00 |
| `invoices/blurry-photo.jpg` | A phone photo too blurry to read |
| `invoices/not-an-invoice-quote.pdf` | A supplier quote, not an invoice |

## Reading the invoice

There's no real service. `ocr/` has the responses Clara Intelligence would return, so you can simulate it.

| File | Case |
|---|---|
| `processing.json` | While the invoice is being read: each step, how long it usually takes and the fields found so far |
| `a-success.json` | Everything was read with high confidence |
| `b-low-confidence.json` | Some fields have low confidence, and the supplier's RFC is incomplete |
| `c-misread.json` | A field was read wrong with high confidence. A check in `warnings` shows the numbers don't add up |
| `unreadable.json` | The file couldn't be read. The user can try again |
| `invalid.json` | The file isn't an invoice. Trying again won't help |

Each field has a `confidence` from 0 to 1, and `warnings` lists checks that failed. Reading takes between 3 and 12 seconds in total (`processing_ms`).

Some files are rejected before they're read. Accept PDF, XML, JPG and PNG up to 10 MB.

## The account

| File | Contents |
|---|---|
| `account.json` | The company, the user, where the money comes from and payment rules |
| `suppliers.json` | Saved suppliers with their bank details |
| `payments.json` | Recent supplier payments |

The user is Mariana, a finance manager at Grupo Andino Comercial in Mexico City.
