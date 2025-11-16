<?php

namespace App\Filament\Resources;

use App\Filament\Resources\StudentResource\Pages;
use App\Filament\Resources\StudentResource\RelationManagers;
use App\Models\Student;
use Filament\Forms;
use Filament\Forms\Form;
use Filament\Resources\Resource;
use Filament\Tables;
use Filament\Tables\Table;
use Filament\Forms\Components\TextInput;
use Filament\Forms\Components\DatePicker;
use Filament\Forms\Components\Select;
use Filament\Tables\Columns\TextColumn;
use Filament\Tables\Columns\BadgeColumn;
use Filament\Tables\Filters\SelectFilter;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\SoftDeletingScope;

class StudentResource extends Resource
{
    protected static ?string $model = Student::class;
    protected static ?string $navigationIcon = 'heroicon-o-user-group';
    protected static ?string $navigationGroup = 'Academics';

    public static function form(Form $form): Form
    {
        return $form->schema([
            TextInput::make('first_name')->required(),
            TextInput::make('last_name')->required(),
            TextInput::make('email')->email()->unique(ignoreRecord: true)->required(),
            TextInput::make('phone'),
            DatePicker::make('dob'),
            Select::make('gender')->options([
                'male' => 'Male',
                'female' => 'Female',
                'other' => 'Other',
            ]),
            TextInput::make('guardian_name'),
            TextInput::make('guardian_contact'),
            Select::make('class_id')
                ->relationship('class', 'name')
                ->searchable()
                ->required(),
        ]);
    }

    public static function table(Table $table): Table
    {
        return $table->columns([
            TextColumn::make('first_name')->sortable()->searchable(),
            TextColumn::make('last_name')->sortable()->searchable(),
            TextColumn::make('email'),
            TextColumn::make('class.name')->label('Class'),
            TextColumn::make('dob')->date(),
            BadgeColumn::make('gender')->colors([
                'primary' => 'male',
                'pink' => 'female',
                'gray' => 'other',
            ]),
        ])
        ->filters([
            SelectFilter::make('class_id')->relationship('class', 'name'),
        ])
        ->actions([Tables\Actions\EditAction::make()])
        ->bulkActions([Tables\Actions\DeleteBulkAction::make()]);
    }
}
