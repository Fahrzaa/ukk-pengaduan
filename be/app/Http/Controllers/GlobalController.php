<?php

namespace App\Http\Controllers;

use App\Models\Pengaduan;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Str;

class GlobalController extends Controller
{
    public function handleRegis(Request $r)
    {
        $validate = $r->validate([
            "name" => "required",
            "email" => "required",
            "password" => "required",
        ]);

        $create = User::create($validate);

        return response()->json([
            "message" => "Berhasil Membuat Akun",
            "data" => $create,
            "status" => "succes"
        ], 200);
    }

    public function handleAuth(Request $r)
    {
        $account = User::where("name", $r->name)->first();

        if (!$account) {
            return response()->json([
                "message" => "Username tidak ditemukan"
            ], 404);
        }

        if (!Hash::check($r->password, $account->password)) {
            return response()->json([
                "message" => "Password salah"
            ], 404);
        }

        $token = $account->createToken("auth_token")->plainTextToken;

        return response()->json([
            "message" => "Login sukses",
            "status" => "succes",
            "token" => $token
        ], 200);
    }

    public function handleCek(Request $r)
    {
        $check = Pengaduan::where("token", $r->token)->first();

        if (!$check) {
            return response()->json([
                "message" => "Data not found / data tidak di temukan",
                "status" => "error"
            ], 404);
        }

        return response()->json([
            "status" => "success",
            "data" => $check
        ], 200);
    }

    public function handlePengaduan(Request $r)
    {

        do {
            $token = strtoupper(Str::random(5));
        } while (Pengaduan::where('token', $token)->exists());

        $validate = $r->validate([
            "nama" => "required",
            "keluhan" => "required",
            "nomor" => "required",
        ]);

        $data = array_merge($validate, ['token' => $token, "nis" => $r->nis]);
        $crate = Pengaduan::create($data);
        return response()->json([
            "message" => "Sukses mengajukan pengaduan",
            "data" => $crate
        ], 200);
    }
}
