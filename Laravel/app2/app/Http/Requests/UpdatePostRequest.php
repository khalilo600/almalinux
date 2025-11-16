<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule; // Add this line

class UpdatePostRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        // For now, we'll allow any user to update a post.
        // In a real application, you might check if the user owns the post:
        // return $this->user()->can('update', $this->post);
        return true;
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, \Illuminate\Contracts\Validation\ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        return [
            'title' => [
                'required',
                'string',
                'max:255',
                // Ignore the current post's title when checking for uniqueness
                Rule::unique('posts')->ignore($this->post->id),
            ],
            'body' => 'required|string',
        ];
    }
}
