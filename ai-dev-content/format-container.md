## Find

```regex
(^:::[^\n]*\n)\n*([\s\S]*?)\n*(^:::)\n*
```

## Replace

```regex
$1\n$2\n\n$3\n\n
```
