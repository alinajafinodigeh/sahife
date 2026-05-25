<?php

namespace App\Http\Controllers;

use Carbon\CarbonInterface;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Carbon;
use Illuminate\Support\Facades\Auth;

class TestController extends Controller
{
    public function phpinfo(): void
    {
        phpinfo();
    }

    public function time(): Carbon|CarbonInterface
    {
        return now();
    }

    public function token(Request $request): JsonResponse
    {
        $token = $request->bearerToken();
        if ($token === 'test-api-token') {
            return response()->json(['message' => 'Token valid']);
        }

        return response()->json(['message' => 'Invalid token'], 401);
    }

    public function auth(): void
    {
        $user = Auth::user();
        $isAuthenticated = Auth::check();
        $currentGuard = null;

        foreach (array_keys(config('auth.guards')) as $guard) {
            if (Auth::guard($guard)->check()) {
                $currentGuard = $guard;
                break;
            }
        }

        dd([
            'user' => $user,
            'isAuthenticated' => $isAuthenticated,
            'currentGuard' => $currentGuard,
            'availableGuards' => config('auth.guards'),
        ]);
    }

    public function headers(): void
    {
        dd(request()->headers->all());
    }

    public function t1(): void
    {
        dump('t1');
    }

    public function t2(): void
    {
        dump('t2');
    }

    public function t3(): void
    {
        dump('t3');
    }

    public function t4(): void
    {
        dump('t4');
    }

    public function t5(): void
    {
        dump('t5');
    }

    public function t6(): void
    {
        dump('t6');
    }
}
