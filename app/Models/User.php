<?php

namespace App\Models;

// use Illuminate\Contracts\Auth\MustVerifyEmail;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;

class User extends Authenticatable
{
    /** @use HasFactory<\Database\Factories\UserFactory> */
    use HasFactory, Notifiable;

    protected $table = 'usuarios';
    
    // Disable default timestamps if column names don't match created_at/updated_at
    // But we defined timestamps() in migration so it's fine.
    // However, the schema has 'fecha_creacion' which is similar to created_at.
    // The migration I wrote has $table->timestamps() AND $table->timestamp('fecha_creacion').
    // I should probably rely on standard timestamps or map them.
    // For now, let's keep it simple.
    
    protected $appends = ['name'];

    public function getNameAttribute()
    {
        return $this->nombre;
    }

    protected $fillable = [
        'nombre',
        'email',
        'password',
        'telefono',
        'rol_id',
        'estado',
        'fecha_creacion',
    ];

    protected $hidden = [
        'password',
        'remember_token',
    ];

    protected function casts(): array
    {
        return [
            'email_verified_at' => 'datetime',
            'password' => 'hashed',
            'estado' => 'boolean',
        ];
    }

    public function rol()
    {
        return $this->belongsTo(Role::class, 'rol_id');
    }
}
