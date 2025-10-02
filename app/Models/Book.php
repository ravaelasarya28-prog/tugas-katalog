<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Book extends Model
{
    use HasFactory;

    protected $fillable = [
        'title',
        'author',
        'category',
        'year',
        'pages',
        'rating',
        'description',
        'image'
    ];

    protected $casts = [
        'year' => 'integer',
        'pages' => 'integer',
        'rating' => 'decimal:1'
    ];
}
