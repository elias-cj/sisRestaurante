<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Mesa extends Model
{
    use HasFactory;

    protected $table = 'mesas';
    public $timestamps = false;

    protected $fillable = [
        'numero',
        'capacidad',
        'ubicacion',
        'estado',
    ];
}
