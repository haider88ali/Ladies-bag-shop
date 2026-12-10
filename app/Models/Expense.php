<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Expense extends Model
{
    public const CATEGORIES = ['Purchasing', 'Shipping', 'Utilities', 'Rent', 'Marketing', 'Packaging', 'Other'];

    protected $fillable = [
        'title', 'category', 'amount', 'expense_date', 'vendor', 'notes', 'images', 'created_by',
    ];

    protected $casts = [
        'amount' => 'decimal:2',
        'expense_date' => 'date:Y-m-d',
        'images' => 'array',
    ];

    public function creator(): BelongsTo
    {
        return $this->belongsTo(User::class, 'created_by');
    }
}
